"use client";

import Modal from "./Modal";
import { useAuthModal } from "../store/useAuthModalStore";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { FcGoogle } from "react-icons/fc";

export default function RegisterModal() {
 const { isRegisterOpen, closeRegister, openLogin } = useAuthModal();
  return (
    <Modal title="Register" isOpen={isRegisterOpen} onClose={closeRegister}>
      {/* header */}
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-semibold text-gray-900">
          Welcome to Airbnb
        </h2>
        <p className="text-sm text-gray-500">
          Fill in the form below to create an account
        </p>
      </div>

      <form className="space-y-6">
        <Input
          name="name"
          label="Name"
          type="text"
          value={""}
          onChange={() => {}}
        />
        <Input
          name="email"
          label="Email"
          type="text"
          value={""}
          onChange={() => {}}
        />
        <Input
          name="password"
          label="Password"
          type="text"
          value={""}
          onChange={() => {}}
        />
        <Button type="submit">Continue</Button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-4  text-gray-500">Or</span>
          </div>
        </div>

        <Button type="button" variant="outline" icon={<FcGoogle size={22} />}>
          Continue with Google
        </Button>
        <p className="text-gray-500 text-center text-sm mt-6">
          Already have an account?{" "}
          <span
            onClick={openLogin}
            className="text-primary cursor-pointer font-semibold hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </Modal>
  );
}
