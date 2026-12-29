export class ApprovalService {
  approveRequest(requestId: string) {
    return {
      requestId,
      status: "Approved"
    };
  }
}
