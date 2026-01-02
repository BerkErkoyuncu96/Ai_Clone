import Chathelp from "@/components/chathelp";
import Chatinput from "@/components/chatinput";
import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-2">
      <div className=" mx-auto flex flex-col items-center gap-5 w-full">
        <h2 className="text-xl md:text-3xl font-semibold text-white px-4"> 
          What can I help with?
        </h2>
        <Chathelp />
        <Chatinput/>
      </div>
    </main>
  );
}
