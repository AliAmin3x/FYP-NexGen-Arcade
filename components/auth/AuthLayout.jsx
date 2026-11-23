import Image from "next/image";
import Logo from "../layout/Logo";

export default function AuthLayout({ title, subtitle, children, image = "/img3.jpg" }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <Image src={image} alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/20" />
        <div className="absolute bottom-12 left-12 right-12">
          <h2 className="heading text-7xl">Your games.<br /><span className="text-gradient">One library.</span></h2>
        </div>
      </div>
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="heading text-5xl">{title}</h1>
          {subtitle && <p className="mt-3 text-sm text-white/50">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
