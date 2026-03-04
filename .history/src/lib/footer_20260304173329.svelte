
    <script>
    import * as img from "../imagedata.js";
    import emailjs from "@emailjs/browser";

    // Initialize EmailJS (use your public key)
    emailjs.init("YOUR_PUBLIC_KEY");

    // Bind form fields
    let name = "";
    let email = "";
    let message = "";
    let status = "";

    const handleSubmit = async (e) => {
        e.preventDefault(); // prevent page reload

        if (!name || !email || !message) {
        status = "Please fill all fields.";
        return;
        }

        try {
        const result = await emailjs.send(
            "YOUR_SERVICE_ID", // from EmailJS dashboard
            "YOUR_TEMPLATE_ID", // your email template ID
            {
            from_name: name,
            from_email: email,
            message: message,
            },
            "YOUR_PUBLIC_KEY"
        );
        console.log(result);
        status = "Email sent successfully!";
        name = email = message = ""; // reset form
        } catch (error) {
        console.error(error);
        status = "Failed to send email. Try again.";
        }
    };
    </script>

    <footer class="" >
    <div class=" mx-auto">

        <div class="max-w-2xl">

        <h2 class="mb-4 xl:mb-8">Let's work together</h2>

        <form class="mt-6 space-y-8">
            <div>
            <p class="">Name</p>
            <input
                type="text"
                required
                placeholder="Yourname"
                class="w-full px-0 py-2 bg-transparent border-b-2 
                    focus:outline-none 
                    placeholder-medyolight"
            />
            </div>

            <div>
            <p class="">Email</p>
            <input
                type="email"
                required
                placeholder="your.email@example.com"
                class="w-full px-0 py-2 bg-transparent border-b-2 
                    focus:outline-none
                    placeholder-medyolight"
            />
            </div>
            <div>
            <p class="">Message</p>
            <textarea
                required
                rows="3"
                placeholder="Say hello..."
                class="w-full px-0 py-2 bg-transparent border-b-2 
                    focus:outline-none
                    resize-none placeholder-medyolight"
            ></textarea>
            </div>

            <button
            type="submit"
            class="px-8 py-4 bg-dark rounded-lg text-light cursor-pointer hover:bg-light border-1  hover:text-dark duration-400 ease-out"
            >
            Send message
            </button>
        </form>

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