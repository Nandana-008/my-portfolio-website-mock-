import { useState } from "react"

function Contacts () {

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        topic: "",
        message: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const {id, value, name} = e.target;
        const targetKey = id || name;

        setFormData((prev) => ({
            ...prev, [targetKey]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const url = "https://frankterritory-us.backendless.app/api/data/Portofolio%20Messages";

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "First Name": formData.firstName,
                    "Last Name": formData.lastName,
                    "Email": formData.email,
                    "Message": formData.message,
                    "Phone Number": formData.phoneNumber,
                    "Topic": formData.topic
                })
            });

            if (response.ok) {
                alert ("Message successfully sent!");
                setFormData({firstName: "", lastName: "", email: "", phoneNumber: "", topic: "", message: ""});
            } else {
                alert("Message failed to send");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Failed to connect");
        }
    };





    return(
        <div className="px-6 py-16 flex flex-col items-center justify-center gap-10 bg-[#1a0145] md:px-12 md:py-21">
            <div className="flex flex-col items-center justify-center gap-6 text-center">
                <p className="text-sm text-white">Get in touch</p>
                <p className="text-4xl font-bold text-[#5E3BEE]">Contact me</p>
                <p className="text-white max-w-md text-sm">Let's share ideas, and build something together!. </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center gap-6 w-full max-w-xl">
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 w-full">
                    <div className="flex flex-col gap-1">
                        <label className="text-white" htmlFor="first-name">First name</label>
                        <input className="border border-[#5E3BEE] text-white" type="text" id="firstName" value={formData.firstName} onChange={handleChange} required />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-white" htmlFor="last-name">Last name</label>
                        <input className="border border-[#5E3BEE] text-white" type="text" id="lastName" value={formData.lastName} onChange={handleChange} required />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-white" htmlFor="email">Email</label>
                        <input className="border border-[#5E3BEE] text-white" type="email" id="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-white" htmlFor="phone-number">Phone Number</label>
                        <input className="border border-[#5E3BEE] text-white" type="text" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
                    </div>
                </div>

                <div className="flex flex-col items-start gap-4 w-full">
                    <label className="text-white text-sm" htmlFor="select">Choose a topic</label>
                    <select className="border border-[#5E3BEE] w-full p-2 text-[#5E3BEE]" name="topic" id="topic" value={formData.topic} onChange={handleChange}>
                        <option value="" disabled selected hidden>Select one...</option>
                        <option value="web-design">Web Design</option>
                        <option value="UI/UX-design">UI/UX Design</option>
                        <option value="software-dev">Software Development</option>
                    </select>
                    <textarea className="border border-[#5E3BEE] text-[#5E3BEE] w-full h-40 p-3" id="message" value={formData.message} onChange={handleChange} placeholder="Type your message..."></textarea>
                    <button type="submit"  className="bg-[#5E3BEE] hover:bg-white text-white hover:text-[#5E3BEE] cursor-pointer p-4 rounded-lg w-fit">Submit</button>
                </div>
            </form>
        </div>
    )
}

export default Contacts