    <script>
    import emailjs from "@emailjs/browser";

    emailjs.init("i3whXARXM6KxhqB3a");

    let name = "";
    let email = "";
    let message = "";
    let toast = "";
    let showToast = false;

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
        const result = await emailjs.send(
            "service_16qgvuk",
            "template_7gf2z88",
            { from_name: name, from_email: email, message },
            "i3whXARXM6KxhqB3a"
        );
        console.log(result);

        toast = "Email sent successfully!";
        showToast = true;

        // auto-hide toast after 3 seconds
        setTimeout(() => (showToast = false), 3000);

        name = email = message = ""; // reset form
        } catch (error) {
        console.error(error);
        toast = "Failed to send email. Try again.";
        showToast = true;
        setTimeout(() => (showToast = false), 3000);
        }
    };
    </script>

    <footer class="" >
    
    <div class=" mx-auto">
    {#if showToast}
  <div
    class="fixed bottom-4 right-4 bg-dark text-light px-6 py-3 rounded shadow-lg animate-fade-in"
  >
    {toast}
  </div>
{/if}

        <div class="max-w-2xl">

        <h2 class="mb-4 xl:mb-8">Let's work together</h2>

        <form class="mt-6 space-y-8" on:submit={handleSubmit}>
        <div>
            <p>Name</p>
            <input
            type="text"
            required
            placeholder="Yourname"
            bind:value={name}
            class="w-full px-0 py-2 bg-transparent border-b-2 focus:outline-none placeholder-medyolight"
            />
        </div>

        <div>
            <p>Email</p>
            <input
            type="email"
            required
            placeholder="your.email@example.com"
            bind:value={email}
            class="w-full px-0 py-2 bg-transparent border-b-2 focus:outline-none placeholder-medyolight"
            />
        </div>

        <div>
            <p>Message</p>
            <textarea
            required
            rows="3"
            placeholder="Say hello..."
            bind:value={message}
            class="w-full px-0 py-2 bg-transparent border-b-2 focus:outline-none resize-none placeholder-medyolight"
            ></textarea>
        </div>

        <button
            type="submit"
            class="px-8 py-4 bg-dark rounded-lg text-light cursor-pointer hover:bg-light border-1 hover:text-dark duration-400 ease-out"
        >
            Send message
        </button>
        </form>

<p class="mt-2 text-sm text-green-500">{status}</p>

        <div class="flex flex-row items-center gap-4 mt-16">
            <a
            href="https://www.facebook.com/share/1Da6x7yam2/"
            >
            <i class="fa-brands fa-facebook text-[1.7rem] md:text-[2.3rem] hover:text-[#1877F2] duration-300"></i>

            </a>
            <a
            href="https://www.linkedin.com/in/latrell-cruz-a11975387/"
            >
            <i class="fa-brands fa-linkedin text-[1.8rem]  md:text-[2.3rem] hover:text-[#0A66C2] duration-300"></i>

            </a>
            <a
            href="https://github.com/Latrell26"
            >
            <i class="fa-brands fa-github text-[1.8rem] md:text-[2.3rem] duration-300"></i>
            </a>
        </div>


        <div class="mt-16 mb-8">
            <h6 class="text-sm text-medyolight">© 2025 Latrell Cruz. All rights reserved.</h6>
        </div>

        </div>
    </div>
    </footer>