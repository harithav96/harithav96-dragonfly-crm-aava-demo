export class UnifiedViewService {
  getRelationshipStatus(relationshipId: string) {
    return {
      relationshipId,
      status: "Active",
      products: []
    };
  }
}
