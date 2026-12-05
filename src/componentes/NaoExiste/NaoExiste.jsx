import { CiFileOff } from "react-icons/ci";
export default function NaoExite() {
  return (
    <div className="flex flex-col items-center  text-[#9B7EBD]">
      <CiFileOff className="text-6xl" />
      <p className="text-3xl">Nenhum caderno encontrado!!</p>
    </div>
  );
}
