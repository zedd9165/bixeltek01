
export const metadata = {
    title: "Enterprise Workforce Management Platform | Bixeltek Case Study",
    description:
        "How Bixeltek engineered an integrated enterprise workforce platform featuring bilingual Flutter mobile applications, a React HR admin portal, secure backend APIs, employee self-service, automated notifications, and HR management workflows.",
    keywords:
        "Enterprise workforce management platform, Employee management software development, Flutter enterprise app development, HR management software development, Custom employee portal development, React admin dashboard development, Node.js backend development, Enterprise mobile app development, Bixeltek case study",
    openGraph: {
        title: "Enterprise Workforce Management Platform | Bixeltek Case Study",
        description:
            "Discover how Bixeltek built a connected enterprise workforce ecosystem with bilingual mobile applications, centralized HR administration, secure APIs, and automated employee engagement workflows.",
        type: "website",
    },
    alternates: {
        canonical:
            "https://bixeltek.com/case-studies/enterprise-workforce-management-platform-app",
    },
};

import React from "react";
import heroimg from "@/assets/web-and-mobile-overview.jpg";
import EnterpriseWorkforceCaseStudySection from "@/components/CasestudyMain/EnterpriseWorkforceCaseStudySection";

export default function EnterpriseWorkforceCaseStudy() {
    return (
        <>
            <section
                className="h-[70vh] md:h-[85vh] w-full mx-auto bg-cover bg-center relative"
                style={{ backgroundImage: `url(${heroimg.src})` }}
            >
                <div className="absolute inset-0 bg-black opacity-30"></div>

                <div className="relative z-10 flex flex-col items-start pl-5 pr-5 md:pr-0 md:pl-20 md:max-w-[75%] font-sofiasanscondensed justify-center h-full">
                    <p className="text-left text-white font-poppins uppercase mb-5">
                        Case Study
                    </p>

                    <h1 className="font-sofiasanscondensed text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl max-w-5xl">
                        Engineering an Enterprise Workforce Platform for Seamless Employee Management
                    </h1>
                </div>
            </section>

            <section>
                <EnterpriseWorkforceCaseStudySection />
            </section>
        </>
    );
}
