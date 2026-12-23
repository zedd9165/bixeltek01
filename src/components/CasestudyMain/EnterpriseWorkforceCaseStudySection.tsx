
'use client';

import { useEffect, useState } from 'react';
import { MdKeyboardArrowUp } from 'react-icons/md';
import Link from 'next/link';

const sections = [
    { id: 'about', label: 'About' },
    { id: 'struggle', label: 'The Challenge' },
    { id: 'strategy', label: 'The Bixeltek Build' },
    { id: 'results', label: 'What We Delivered' },
    { id: 'conclusion', label: 'The Takeaway' },
    { id: 'cta', label: 'Build Your Success Story.' },
];

type Challenge = {
    problem: string;
    solution: string;
};

type StrategyStep = {
    title: string;
    des: string;
    points: string[];
    suffix: string;
    challenge?: Challenge;
};

const strategySteps: StrategyStep[] = [
    {
        title: 'A Unified Architecture for Three Connected Systems',
        des: 'Instead of treating employee management, HR administration, and backend operations as separate projects, we engineered them as parts of one connected workforce ecosystem. The architecture brings together a cross-platform mobile application, a centralized web administration portal, and a dedicated REST API backend.',
        points: [
            'Flutter mobile application supporting both Android and iOS',
            'React and TypeScript administration portal for HR teams and system administrators',
            'Centralized Node.js and Express backend with MySQL database integration',
            'Dedicated REST API endpoints separating employee and administrative operations',
        ],
        suffix: 'Each application serves a different operational purpose while working through a common backend, creating a consistent foundation for employee self-service and HR management.',
        challenge: {
            problem: 'The mobile application and administration portal needed different interfaces, permissions, and workflows while operating on the same workforce data. Without a clearly separated architecture, maintaining consistent business logic and access control across both applications would become difficult.',
            solution: 'We implemented a centralized REST API architecture with distinct employee and admin endpoint groups. The Flutter and React applications communicate with the same backend through dedicated routes, while authentication middleware and role-based authorization control access to protected operations.',
        },
    },
    {
        title: 'A Bilingual Flutter Employee Experience',
        des: 'We developed a cross-platform employee application focused on making everyday HR interactions accessible through a mobile-first experience. The application supports English and Arabic, including right-to-left layouts, so employees can interact with the platform in their preferred language.',
        points: [
            'Flutter application targeting both Android and iOS',
            'English and Arabic localization with RTL interface support',
            'Structured application state management using BLoC and Cubit',
            'GoRouter-based navigation across employee workflows',
            'Secure local credential storage and persistent application preferences',
            'Loading skeletons, animations, image compression, and connectivity-aware screens',
        ],
        suffix: 'The result is a single mobile application designed to support different language preferences while keeping the underlying experience consistent across platforms.',
        challenge: {
            problem: 'Supporting two languages is more involved than translating interface labels. Arabic requires right-to-left layout handling, while navigation, content alignment, and individual interface components must remain usable in both language directions.',
            solution: 'We implemented centralized localization using English and Arabic translation resources and structured the application around reusable Flutter components. This allowed translated content and RTL presentation to be managed consistently rather than implementing language-specific screens separately.',
        },
    },
    {
        title: 'Secure Employee Onboarding and Authentication',
        des: 'We developed a structured employee registration and authentication workflow that connects pre-provisioned workforce records with mobile identity verification. Employees can establish their accounts through a guided registration process rather than relying on an unrestricted public signup system.',
        points: [
            'HR-managed employee provisioning through the administration portal',
            'Six-step employee self-registration workflow',
            'SMS-based mobile verification through OTP',
            'Email verification using six-digit OTP codes',
            'Password creation with bcrypt hashing',
            'Employee ID and password-based returning-user authentication',
            'Email OTP-based password recovery with single-use reset tokens',
        ],
        suffix: 'By connecting employee onboarding to existing workforce records, the platform establishes a controlled registration process with multiple verification stages.',
        challenge: {
            problem: 'Employee registration needed to verify that a person was associated with an existing workforce record before granting access. Mobile verification, email verification, and password recovery also needed to work as separate but connected security workflows.',
            solution: 'We implemented a pre-provisioned registration flow with employee record lookup, SMS OTP verification, and email OTP verification. Passwords are securely hashed, while the recovery process uses expiring, single-use reset tokens to prevent reuse of password reset links.',
        },
    },
    {
        title: 'Building a Centralized HR Administration Portal',
        des: 'We engineered a dedicated web administration portal that gives HR teams and authorized administrators a centralized interface for managing employee records and workforce operations. Instead of requiring separate tools for everyday HR activities, the portal brings key management functions into one application.',
        points: [
            'React 19, TypeScript, Vite, and Tailwind CSS-based frontend',
            'Role-based access for standard administrators and super administrators',
            'Employee creation, editing, searching, and filtering',
            'Department and employee record management',
            'Leave request review, approval, and rejection with remarks',
            'Leave policy and annual leave quota management',
            'Admin invitations, profile management, and access administration',
        ],
        suffix: 'The administration portal provides HR teams with a single operational interface for managing employee information and day-to-day workforce processes.',
        challenge: {
            problem: 'Different administrative users require different levels of access. HR operations such as employee management and leave approvals must remain accessible to standard administrators, while sensitive administrative functions need stricter permissions.',
            solution: 'We implemented role-based access control with separate admin and super-admin permissions. Protected operations are validated through backend authorization middleware, ensuring that access restrictions are enforced beyond the frontend interface.',
        },
    },
    {
        title: 'Employee Self-Service and Leave Management',
        des: 'We connected everyday employee HR interactions to the mobile application, allowing employees to access important information and submit requests without depending entirely on manual HR communication.',
        points: [
            'Employee dashboard displaying available annual leave balance',
            'Leave application submission through the mobile app',
            'Personal leave history and approval status tracking',
            'Employee profile viewing and editing',
            'Emergency contact information management',
            'Profile photo uploads with image compression',
        ],
        suffix: 'Employees can access their own HR information and follow the progress of leave requests through the same application they use for company updates and communication.',
    },
    {
        title: 'Internal Communications and Employee Engagement',
        des: 'We developed an integrated communication layer that allows administrators to distribute company updates, announcements, and important information directly to employees through the mobile application.',
        points: [
            'Targeted and broadcast push notifications',
            'Rich-text corporate announcements and news management',
            'Promotional banners displayed within the employee application',
            'Company event creation and calendar visibility',
            'Monthly and ad-hoc Yes/No employee pulse surveys',
            'Survey response collection and Excel export',
            'Individual and bulk notification read-status management',
        ],
        suffix: 'By connecting administration tools with mobile notifications and content modules, the platform creates a direct communication channel between HR teams and employees.',
        challenge: {
            problem: 'Employee communications involve different types of content and delivery requirements. Immediate announcements, scheduled reminders, recurring notifications, and surveys cannot all be handled effectively through a single manual publishing workflow.',
            solution: 'We developed separate administration workflows for announcements, events, promotional content, notifications, and surveys. The backend also includes scheduled and recurring notification processing, along with automated monthly survey distribution.',
        },
    },
    {
        title: 'Automated Notifications and Background Workflows',
        des: 'We built backend automation to handle recurring employee communications and scheduled activities without requiring administrators to manually trigger every notification.',
        points: [
            'Scheduled push notification delivery using Firebase Cloud Messaging',
            'Recurring notification processing based on configured schedules',
            'Automated monthly employee survey generation and distribution',
            'Background cron jobs for time-based operations',
            'Push notification token management and invalid-token cleanup',
        ],
        suffix: 'This automation allows routine communication workflows to operate through predefined schedules while keeping administrative control over notification content and configuration.',
        challenge: {
            problem: 'Scheduled and recurring notifications require backend processes that operate independently of an administrator actively using the portal. The system also needs to handle invalid notification tokens and distinguish one-time schedules from recurring rules.',
            solution: 'We implemented dedicated cron-based background jobs for scheduled notifications, recurring notifications, and monthly surveys. Firebase Cloud Messaging handles push delivery, with automatic cleanup of invalid device tokens.',
        },
    },
    {
        title: 'A Structured Backend and API Ecosystem',
        des: 'We engineered a centralized backend responsible for application communication, business logic, authentication, workforce records, and integrations. The API layer supports both mobile employee operations and web-based administration workflows.',
        points: [
            'Node.js and Express 5 backend architecture',
            'MySQL database with Sequelize ORM',
            'Structured employee and administrator REST API endpoints',
            'Dedicated authentication and protected application routes',
            'Employee, department, leave, notification, event, promotion, and survey data models',
            'Excel-based employee bulk import with row-level error reporting',
            'Excel exports for workforce and survey information',
            'BunnyCDN integration for media storage and delivery',
        ],
        suffix: 'The backend provides a shared foundation for both applications, with dedicated API boundaries and centralized data management.',
        challenge: {
            problem: 'The platform needed to support multiple operational modules while maintaining consistent data access between the mobile application and administration portal. Employee and administrative operations also needed separate access boundaries.',
            solution: 'We structured the API around dedicated employee and admin route groups, backed by shared database models and Sequelize. Authentication and role-based middleware protect sensitive endpoints, while separate application collections document the available API operations.',
        },
    },
    {
        title: 'Enterprise Authentication and Security Controls',
        des: 'Security was integrated throughout the platform rather than treated as an isolated login feature. We implemented multiple layers of authentication, authorization, request protection, and application-level safeguards across the backend and administration portal.',
        points: [
            'JWT-based authentication with rotating refresh tokens',
            'SMS OTP-based multi-factor authentication for administrators',
            'Bcrypt password hashing',
            'Helmet security headers and strict HSTS configuration',
            'CORS allowlisting and host validation middleware',
            'Dedicated rate limiting for login, OTP, and general API requests',
            'Winston-based structured backend logging',
            'OTP-verified safeguards for sensitive bulk administrative operations',
        ],
        suffix: 'These controls establish a layered security approach across employee access, administrative authentication, and protected backend operations.',
        challenge: {
            problem: 'The system manages employee records and administrative operations that require different security requirements. Standard authentication alone would not provide sufficient protection for administrative access and sensitive bulk actions.',
            solution: 'We implemented JWT-based authentication, administrator SMS MFA, role-based endpoint protection, request rate limiting, host validation, and strict CORS policies. Sensitive administrative operations also use additional OTP verification.',
        },
    },
];

export default function EnterpriseWorkforceCaseStudySection() {
    const [activeId, setActiveId] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            for (const section of sections) {
                const el = document.getElementById(section.id);

                if (el) {
                    const rect = el.getBoundingClientRect();

                    if (rect.top <= 150 && rect.bottom >= 150) {
                        setActiveId(section.id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="flex w-full max-w-7xl mx-auto px-6 py-20 space-x-8">
            <div className="w-full md:w-2/3 space-y-12">

                {/* Breadcrumbs */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#670ef7]">
                    <Link href="/" className="hover:underline">
                        Bixeltek
                    </Link>
                    <span>/</span>
                    <Link href="/services/build" className="hover:underline">
                        Web & App Development
                    </Link>
                    <span>/</span>
                    <span className="text-gray-600">Case Study</span>
                </div>

                {/* About */}
                <div id="about" className="scroll-mt-32">
                    <h2 className="text-3xl font-sofiasanscondensed tracking-wide font-bold text-[#670ef7] mb-4">
                        About the Project
                    </h2>

                    <p className="text-lg font-poppins">
                        Large workforces require more than a basic employee application or a standalone HR dashboard. They need connected systems that make employee information, administrative workflows, and internal communication accessible through a consistent digital infrastructure.
                    </p>

                    <p className="text-lg mt-3 font-poppins">
                        Bixeltek engineered an integrated enterprise workforce platform combining a cross-platform mobile application, a centralized web administration portal, and a dedicated backend API ecosystem. The platform brings employee onboarding, leave management, announcements, events, surveys, and administrative operations into one connected environment.
                    </p>

                    <p className="text-lg mt-3 font-poppins">
                        Built with Flutter, React, TypeScript, Node.js, Express, and MySQL, the solution was designed to support bilingual employee experiences, structured HR operations, role-based administration, and automated communication workflows.
                    </p>
                </div>

                {/* Challenge */}
                <div id="struggle" className="scroll-mt-32">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-sofiasanscondensed font-bold text-[#670ef7]">
                        The Challenge
                    </h2>

                    <p className="text-lg font-poppins mb-4 mt-2">
                        The objective was to bring multiple workforce operations into a unified digital ecosystem while maintaining separate, purpose-built experiences for employees and administrators.
                    </p>

                    <ul className="list-disc pl-5 space-y-3 text-lg font-poppins">
                        <li>Employee onboarding required a controlled registration process connected to pre-existing workforce records.</li>
                        <li>Employees needed mobile access to leave information, personal profiles, and HR self-service workflows.</li>
                        <li>HR teams required a centralized portal for managing employees, departments, leave requests, and policies.</li>
                        <li>Internal announcements, events, surveys, and notifications needed to reach employees through a common communication channel.</li>
                        <li>The mobile experience needed to support both English and Arabic, including right-to-left layouts.</li>
                        <li>Different administrative roles required separate permissions and protected operations.</li>
                        <li>Scheduled notifications and recurring employee surveys needed automated backend processing.</li>
                    </ul>

                    <p className="text-lg font-poppins mb-4 mt-6">
                        From an engineering perspective, the project introduced additional challenges:
                    </p>

                    <ul className="list-disc pl-5 space-y-3 text-lg font-poppins">
                        <li>Maintaining consistent data and business logic across Flutter and React applications.</li>
                        <li>Implementing multiple OTP verification workflows across employee and administrator authentication.</li>
                        <li>Separating employee and administrator API access while maintaining a centralized backend.</li>
                        <li>Managing scheduled background jobs for notifications and recurring surveys.</li>
                        <li>Protecting sensitive administrative operations through layered authentication and authorization.</li>
                        <li>Handling media uploads, bulk employee imports, and structured data exports.</li>
                    </ul>
                </div>

                {/* Strategy */}
                <section
                    id="strategy"
                    className="scroll-mt-32 py-8 bg-white relative"
                >
                    <h2 className="text-4xl font-bold text-left text-[#670ef7] mb-2 font-sofiasanscondensed">
                        The Bixeltek Build
                    </h2>

                    <p className="text-base text-black max-w-xl mb-12">
                        This was not simply a mobile application connected to an admin dashboard. We engineered a complete workforce ecosystem using custom <Link href="/services/build" className="text-[#670ef7] hover:underline font-medium">web and mobile application development</Link>, centralized backend architecture, secure authentication, and automated workflows. Here is how we approached the core engineering challenges.
                    </p>

                    <div className="space-y-14">
                        {strategySteps.map((step, index) => (
                            <article key={step.title}>
                                <div className="mb-4 flex items-center gap-4" aria-hidden="true">
                                    <span className="text-5xl font-bold leading-none text-[#670ef7] font-sofiasanscondensed md:text-6xl">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="h-px flex-1 bg-gradient-to-r from-[#670ef7]/40 to-transparent" />
                                </div>

                                <h3 className="mb-3 text-2xl font-semibold text-gray-900 md:text-3xl font-sofiasanscondensed">
                                    {step.title}
                                </h3>

                                <p className="mb-4 leading-relaxed text-gray-700 font-poppins">
                                    {step.des}
                                </p>

                                {step.points.length > 0 && (
                                    <ul className="mb-5 list-disc space-y-2 pl-5 text-gray-700 marker:text-[#670ef7] font-poppins">
                                        {step.points.map((point, i) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>
                                )}

                                {step.suffix && (
                                    <p className="mt-3 leading-relaxed text-gray-700 font-poppins">
                                        {step.suffix}
                                    </p>
                                )}

                                {step.challenge && (
                                    <div className="mt-5 border border-gray-200 rounded-lg overflow-hidden">
                                        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                                            <p className="text-sm font-semibold uppercase tracking-wide text-[#670ef7]">
                                                The Problem
                                            </p>
                                            <p className="text-gray-700 mt-1">
                                                {step.challenge.problem}
                                            </p>
                                        </div>

                                        <div className="px-4 py-3">
                                            <p className="text-sm font-semibold uppercase tracking-wide text-[#670ef7]">
                                                How We Solved It
                                            </p>
                                            <p className="text-gray-700 mt-1">
                                                {step.challenge.solution}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </section>

                {/* Deliverables */}
                <div id="results" className="scroll-mt-32">
                    <h2 className="text-3xl font-sofiasanscondensed font-bold text-[#670ef7] mb-4">
                        What We Delivered
                    </h2>

                    <p className="text-lg font-poppins mb-5">
                        The completed platform brings together the following capabilities across its mobile, web, and backend components.
                    </p>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm md:text-base border border-gray-200">
                            <thead className="bg-black text-white">
                                <tr>
                                    <th className="text-left p-3">Capability</th>
                                    <th className="text-left p-3">Delivered Solution</th>
                                </tr>
                            </thead>

                            <tbody className="bg-white">
                                {[
                                    {
                                        name: 'Employee Mobile App',
                                        outcome: 'Cross-platform Flutter application for Android and iOS with English and Arabic localization.',
                                    },
                                    {
                                        name: 'Employee Onboarding',
                                        outcome: 'Pre-provisioned employee registration with SMS and email OTP verification.',
                                    },
                                    {
                                        name: 'HR Administration',
                                        outcome: 'Centralized React administration portal with role-based access control.',
                                    },
                                    {
                                        name: 'Leave Management',
                                        outcome: 'Employee leave applications, leave history, approval workflows, and policy management.',
                                    },
                                    {
                                        name: 'Internal Communication',
                                        outcome: 'Push notifications, corporate announcements, news, events, and promotional banners.',
                                    },
                                    {
                                        name: 'Employee Engagement',
                                        outcome: 'Monthly and ad-hoc employee surveys with response collection and exports.',
                                    },
                                    {
                                        name: 'Backend Infrastructure',
                                        outcome: 'Node.js, Express, and MySQL-based REST API architecture supporting both applications.',
                                    },
                                    {
                                        name: 'Workflow Automation',
                                        outcome: 'Automated scheduled notifications, recurring reminders, and monthly survey distribution.',
                                    },
                                    {
                                        name: 'Security',
                                        outcome: 'JWT authentication, administrator MFA, role-based authorization, rate limiting, and security headers.',
                                    },
                                    {
                                        name: 'Data & Media Management',
                                        outcome: 'Excel-based employee imports and exports, BunnyCDN media integration, and image processing.',
                                    },
                                ].map((item, index) => (
                                    <tr
                                        key={item.name}
                                        className={index % 2 === 1 ? 'bg-gray-50' : ''}
                                    >
                                        <td className="p-3 font-semibold">
                                            {item.name}
                                        </td>
                                        <td className="p-3">
                                            <MdKeyboardArrowUp className="text-green-600 inline-block text-xl" />
                                            {item.outcome}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Takeaway */}
                <div id="conclusion" className="scroll-mt-32 pb-10">
                    <h2 className="text-3xl font-bold font-sofiasanscondensed text-[#670ef7] mb-4">
                        The Takeaway
                    </h2>

                    <p className="text-lg font-poppins">
                        Enterprise workforce management is not about putting a few HR features inside an application. It is about building <span className="font-semibold">connected digital infrastructure that makes employee operations easier to manage and access.</span>
                    </p>

                    <p className="text-lg font-poppins mt-3">
                        Bixeltek brought employee self-service, HR administration, internal communications, and automated workflows together through a unified platform. Employees gained a dedicated mobile experience, while administrators received centralized tools to manage workforce information and daily HR operations.
                    </p>

                    <p className="text-lg font-poppins mt-3">
                        Behind the interfaces, the platform is supported by a structured API architecture, centralized database, secure authentication, role-based permissions, and automated background processes. Each component was developed to serve its specific purpose while remaining connected to the wider ecosystem.
                    </p>

                    <p className="text-lg font-poppins mt-3">
                        From bilingual Flutter development to custom administrative workflows and backend security engineering, this project demonstrates how thoughtful <Link href="/services/build" className="text-[#670ef7] hover:underline font-medium">web and mobile development</Link> can bring complex enterprise operations into one integrated digital environment.
                    </p>
                </div>

                {/* Services Delivered */}
                <div className="flex flex-wrap items-center gap-3 pt-2 pb-6 text-sm font-medium text-gray-700">
                    <span className="font-semibold text-gray-900">
                        Services Delivered:
                    </span>

                    {[
                        { label: 'Mobile App Development', href: '/services/mobile-app-development' },
                        { label: 'Web Application Development', href: '/services/build' },
                        { label: 'Backend Development', href: '/services/build' },
                        { label: 'API Development & Integration', href: '/services/build' },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-[#3b0764] transition hover:bg-[#670ef7] hover:text-white"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* CTA */}
                <div id="cta" className="scroll-mt-20 pb-20">
                    <h2 className="text-3xl font-bold font-sofiasanscondensed text-[#670ef7] mb-4">
                        Need an Enterprise Platform Built Around Your Operations?
                    </h2>

                    <p className="text-lg font-poppins">
                        At Bixeltek, we engineer custom web applications, mobile platforms, and backend systems that solve real operational challenges. Whether you need an employee management platform, an internal business portal, or a connected enterprise application ecosystem, we build technology around how your organization actually works.
                    </p>

                    <p className="text-lg font-poppins mt-3">
                        Explore our <Link href="/services/build" className="text-[#670ef7] hover:underline font-medium">web and application development services</Link> and <Link href="/services/mobile-app-development" className="text-[#670ef7] hover:underline font-medium">mobile app development capabilities</Link>.
                    </p>

                    <p className="text-lg font-poppins mt-3">
                        Let's build a platform that makes complex operations simpler, more connected, and ready to scale.
                    </p>
                </div>
            </div>

            {/* Sticky Navigation */}
            <aside className="w-1/3 sticky top-32 hidden md:flex justify-center items-center h-max">
                <nav className="space-y-3 border-r-4 flex flex-col items-end border-[#ccc] pr-4">
                    {sections.map(sec => (
                        <a
                            key={sec.id}
                            href={`#${sec.id}`}
                            className={`block text-sm font-medium transition-colors ${
                                activeId === sec.id
                                    ? 'text-[#670ef7] font-semibold'
                                    : 'text-gray-600 hover:text-black'
                            }`}
                        >
                            {sec.label}
                        </a>
                    ))}
                </nav>
            </aside>
        </section>
    );
}
