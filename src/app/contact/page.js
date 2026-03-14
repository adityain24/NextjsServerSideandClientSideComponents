export default function Page() {
  async function submitForm(formData) {
    "use server";
    const formFields = {
      email: formData.get("email"),
      message: formData.get("message"),
    };

    console.log("formFields", formFields);
    console.log("Send these form fields values to backend");

    return formFields;
  }

  return (
    <main className="max-w-md mt-10 mx-auto p-6 bg-white shadow-md rounded-md">
      <h1 className="text-2xl font-bold text-center mb-4">Contact Page</h1>
      <form className="space-y-4" action={submitForm}>
        <div>
          <label
            className="block text-sm font-bold text-gray-700"
            htmlFor="email"
          >
            Email :
          </label>
          <input
            className="border border-gray-300"
            id="name "
            name="email"
            type="email"
            placeholder="Enter Email"
            required
          ></input>
        </div>
        <div>
          <label
            className="block text-sm font-bold text-gray-700 "
            htmlFor="message"
          >
            Message :
          </label>
          <textarea
            className="border border-gray-300"
            placeholder="Enter your message"
            name="message"
            id="message"
            rows="4"
            required
          ></textarea>
        </div>
        <button
          className="p-1 pr-2 bg-gray-400 rounded-md font-bold"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}
