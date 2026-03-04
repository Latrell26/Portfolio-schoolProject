    import emailjs from "@emailjs/browser";

    export const sendEmail = async ({ name, email, message }) => {
    try {
        const result = await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
            from_name: name,
            from_email: email,
            message,
        },
        "YOUR_PUBLIC_KEY"
        );
        return { success: true, result };
    } catch (error) {
        console.error("EmailJS Error:", error);
        return { success: false, error };
    }
    };