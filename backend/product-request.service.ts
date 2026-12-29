export class ProductRequestService {
  createRequest(data: any) {
    return {
      message: "Product request created",
      status: "Pending",
      data
    };
  }
}
