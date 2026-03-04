    import emailjs from "@emailjs/browser";

    export const sendEmail = async ({ name, email, message }) => {
    try {
        const result = await emailjs.send(
        "service_16qgvuk",
        "template_7gf2z88",
        {
            name: "from_name",
            from_email: "from_email",
            email: "message",
        },
        "i3whXARXM6KxhqB3a"
        );
        return { success: true, result };
    } catch (error) {
        console.error("EmailJS Error:", error);
        return { success: false, error };
    }
    };