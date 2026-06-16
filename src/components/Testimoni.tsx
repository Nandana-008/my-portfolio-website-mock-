function Testimoni () {
    return (
        <div className="px-12 py-21 flex flex-col gap-10 bg-[#10002b] min-h-screen md:px-12 md:py-24">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <p className="text-sm text-white">Clients Feeback</p>
                    <h1 className="text-4xl font-bold text-[#5E3BEE]">Customer Testimonials</h1>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="border-3 border-[#5E3BEE] rounded-lg">
                    <div className="flex flex-col justify-center gap-4 py-5 px-4">
                        <p className="text-white">"We entrusted them with the development of our internal enterprise software, and the results truly exceeded our expectations. Communication throughout the project was seamless, the code structure is clean, and the application runs flawlessly without any major bugs. What we appreciated the most was their ability to hit our tight deadlines without compromising quality. Highly recommended!"</p>
                        <div className="flex items-center gap-5">
                            <img className="rounded-full" src="White-man.png" alt="profile-client-bule" height="50px" width="50px"/>
                            <div className="text-white">
                                <p>Robert Kubica</p>
                                <p>NTT Data</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-3 border-[#5E3BEE] rounded-lg">
                    <div className="flex flex-col justify-center gap-4 py-5 px-4">
                        <p className="text-white">"From our very first discussion, they didn't just take our brief—they provided invaluable, strategic input for our e-commerce web app. The final product is highly responsive, lightning-fast, and incredibly intuitive for our customers to navigate. Since launching this web app, we’ve seen a significant boost in our conversion rates."</p>
                        <div className="flex items-center gap-5">
                            <img className="rounded-full" src="Japanese-man.png" alt="profile-client-jepang" height="50px" width="50px"/>
                            <div className="text-white">
                                <p>Ken Kimura</p>
                                <p>Rakuten Inc.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-3 border-[#5E3BEE] rounded-lg">
                    <div className="flex flex-col justify-center gap-4 py-5 px-4">
                        <p className="text-white">"Partnering with them to build our digital platform ecosystem was the best decision we made. The architecture of both the web app and the software is robust and perfectly scalable for future feature rollouts. Exceptional technical expertise combined with a highly professional work ethic. We will definitely collaborate again on future projects."</p>
                        <div className="flex items-center gap-5">
                            <img className="rounded-full" src="Indonesian-man.png" alt="profile-client-indonesia" height="50px" width="50px"/>
                            <div className="text-white">
                                <p>Budi Hartono</p>
                                <p>PT. Sinergi Jaya Digital</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Testimoni