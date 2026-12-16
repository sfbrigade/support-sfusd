"use client";

type ContactStepProps = {
  name: string;
  onNameChange: (name: string) => void;
  email: string;
  onEmailChange: (email: string) => void;
};

export default function ContactStep({
  name,
  onNameChange,
  email,
  onEmailChange,
}: ContactStepProps) {
  return (
    <div>
      <h2 className="font-fredoka text-[28px] font-semibold leading-tight text-brand-raisin">
        Enter your contact information to receive our recommendation of a
        volunteer opportunity that fits your interests and schedule
      </h2>

      <div className="mt-6 flex flex-col gap-4">
        <label className="block">
          <span className="mb-1 block font-lato text-sm font-semibold text-brand-navy">
            Name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Your Name"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-lato text-base text-brand-raisin placeholder:text-gray-400"
          />
        </label>

        <label className="block">
          <span className="mb-1 block font-lato text-sm font-semibold text-brand-navy">
            Email
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-lato text-base text-brand-raisin placeholder:text-gray-400"
          />
        </label>
      </div>

      <p className="mt-4 font-lato text-sm text-gray-500">
        We ask for your email so we can follow up and support you as you connect
        with our partners. We DO NOT STORE your email address. Learn more in our{" "}
        <a href="#" className="text-brand-azure underline">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
