// Function that returns a Promise to simulate fetching data
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true; 

      if (success) {
        resolve({ id: 1, name: "John Doe", email: "john@example.com" });
      } else {
        reject(new Error("Failed to fetch data from server"));
      }
    }, 2000); // 2 seconds delay
  });
}
async function getUserData() {
  console.log("Fetching data from server...");

  try {
    // Await the promise returned by fetchData()
    const data = await fetchData();
    console.log("Data fetched successfully!");
    console.log("Received data:", data);
  } catch (error) {
    console.error("Error fetching data:", error.message);
  } finally {
    console.log("Fetch attempt completed.");
  }
}
getUserData();