"""
Cloud Firestore Repository for Aether Designer
Project: YOUR_GCP_PROJECT_ID | Region: europe-west1
Handles persistence for catalog_components, catalog_solutions, and validation_audits.
"""

import os
import re
import logging
from typing import Dict, Any, List, Optional
from datetime import datetime, timezone

try:
    from google.cloud import firestore
    from google.api_core.exceptions import GoogleAPIError
except ImportError:
    firestore = None
    GoogleAPIError = Exception

logger = logging.getLogger("aether.firestore")

DOC_ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$")


def _validate_doc_id(doc_id: Optional[str]) -> str:
    """Reject path-traversal or reserved Firestore document identifiers."""
    if not isinstance(doc_id, str) or not DOC_ID_RE.match(doc_id):
        raise ValueError("Invalid document identifier")
    return doc_id


def _utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


class FirestoreRepository:
    def __init__(self, project_id: Optional[str] = None):
        self.project_id = project_id or os.environ.get("PROJECT_ID", "YOUR_GCP_PROJECT_ID")
        self.region = os.environ.get("REGION", "europe-west1")
        self.client: Optional[Any] = None
        self._memory_solutions: Dict[str, Dict[str, Any]] = {}
        self._memory_components: Dict[str, Dict[str, Any]] = {}
        self._initialize_client()

    def _initialize_client(self):
        if (
            firestore is None
            or not self.project_id
            or self.project_id == "YOUR_GCP_PROJECT_ID"
            or os.environ.get("AETHER_USE_MEMORY_STORE") == "1"
        ):
            logger.info("Running FirestoreRepository in in-memory mode.")
            self.client = None
            return
        try:
            self.client = firestore.Client(project=self.project_id)
            logger.info("Connected to Cloud Firestore on project: %s", self.project_id)
        except Exception as e:
            logger.warning("Firestore offline/unavailable (%s). Falling back to memory store.", e)
            self.client = None

    # --- Solutions Collection ---
    async def get_solution(self, solution_id: str) -> Optional[Dict[str, Any]]:
        sol_id = _validate_doc_id(solution_id)
        if self.client:
            try:
                doc = self.client.collection("catalog_solutions").document(sol_id).get()
                return doc.to_dict() if doc.exists else None
            except GoogleAPIError as e:
                logger.error("Error reading solution %s from Firestore: %s", sol_id, e)
        return self._memory_solutions.get(sol_id)

    async def list_solutions(self) -> List[Dict[str, Any]]:
        if self.client:
            try:
                docs = (
                    self.client.collection("catalog_solutions")
                    .order_by("updated_at", direction=firestore.Query.DESCENDING)
                    .stream()
                )
                return [doc.to_dict() for doc in docs]
            except GoogleAPIError as e:
                logger.error("Error listing solutions from Firestore: %s", e)
        return sorted(
            list(self._memory_solutions.values()),
            key=lambda x: x.get("updated_at", ""),
            reverse=True,
        )

    async def save_solution(self, solution_data: Dict[str, Any]) -> str:
        sol_id = _validate_doc_id(solution_data.get("solution_id"))
        solution_data["updated_at"] = _utc_now_iso()
        solution_data["target_project"] = self.project_id
        solution_data["region"] = self.region

        if self.client:
            try:
                self.client.collection("catalog_solutions").document(sol_id).set(solution_data)
                return sol_id
            except GoogleAPIError as e:
                logger.error("Error saving solution %s to Firestore: %s", sol_id, e)

        self._memory_solutions[sol_id] = solution_data
        return sol_id

    async def delete_solution(self, solution_id: str) -> bool:
        sol_id = _validate_doc_id(solution_id)
        if self.client:
            try:
                self.client.collection("catalog_solutions").document(sol_id).delete()
                return True
            except GoogleAPIError as e:
                logger.error("Error deleting solution %s from Firestore: %s", sol_id, e)

        return self._memory_solutions.pop(sol_id, None) is not None

    # --- Components Collection ---
    async def get_component(self, component_id: str) -> Optional[Dict[str, Any]]:
        comp_id = _validate_doc_id(component_id)
        if self.client:
            try:
                doc = self.client.collection("catalog_components").document(comp_id).get()
                return doc.to_dict() if doc.exists else None
            except GoogleAPIError as e:
                logger.error("Error reading component %s: %s", comp_id, e)
        return self._memory_components.get(comp_id)

    async def list_components(self) -> List[Dict[str, Any]]:
        if self.client:
            try:
                docs = self.client.collection("catalog_components").stream()
                return [doc.to_dict() for doc in docs]
            except GoogleAPIError as e:
                logger.error("Error listing components: %s", e)
        return list(self._memory_components.values())

    async def save_component(self, component_data: Dict[str, Any]) -> str:
        comp_id = _validate_doc_id(component_data.get("component_id"))
        component_data["updated_at"] = _utc_now_iso()
        if self.client:
            try:
                self.client.collection("catalog_components").document(comp_id).set(component_data)
                return comp_id
            except GoogleAPIError as e:
                logger.error("Error saving component %s: %s", comp_id, e)
        self._memory_components[comp_id] = component_data
        return comp_id

    async def delete_component(self, component_id: str) -> bool:
        comp_id = _validate_doc_id(component_id)
        if self.client:
            try:
                self.client.collection("catalog_components").document(comp_id).delete()
                return True
            except GoogleAPIError as e:
                logger.error("Error deleting component %s: %s", comp_id, e)
        return self._memory_components.pop(comp_id, None) is not None
