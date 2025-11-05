export async function submitReview(formData: FormData) {
  "use server";

  const reviewData = {
    productId: formData.get("productId") as string,
    comment: formData.get("comment") as string,
    name: formData.get("name") as string,
    submittedAt: new Date().toISOString(),
  };

  console.log("📝 NEW REVIEW SUBMITTED - SERVER ACTION:");
  console.log("----------------------------------------");
  console.log("Product ID:", reviewData.productId);
  console.log("Reviewer Name:", reviewData.name);
  console.log("Comment:", reviewData.comment);
  console.log(
    "Submitted at:",
    new Date(reviewData.submittedAt).toLocaleString()
  );
  console.log("----------------------------------------\n");

  await new Promise((resolve) => setTimeout(resolve, 500));
}