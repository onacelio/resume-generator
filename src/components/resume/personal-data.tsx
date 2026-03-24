import { Input, Label, TextArea } from "@heroui/react";
import { Mail, MapPin, Phone, User, Link, Globe } from "lucide-react";
import { useResumeStore } from "../../context";

export function PersonalData() {
  const { data, setData } = useResumeStore();

  return (
    <div className="space-y-5">
      <h2 className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-white">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
          <User className="h-4 w-4 text-primary" />
        </div>
        Dados Pessoais
      </h2>

      <div className="border-l-4 border-primary bg-slate-800 p-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1 col-span-2">
            <Label
              htmlFor="name"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70"
            >
              Nome completo
            </Label>
            <Input
              id="name"
              placeholder="Digite seu nome"
              type="text"
              onChange={(e) => {
                setData({ ...data, name: e.target.value });
              }}
              className='rounded-sm bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>

          <div className="flex flex-col gap-1 col-span-2">
            <Label
              htmlFor="position"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70"
            >
              Cargo (caso tenha)
            </Label>
            <Input
              id="position"
              placeholder="Digite seu cargo"
              type="text"
              onChange={(e) => {
                setData({ ...data, position: e.target.value });
              }}
              className='rounded-sm bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label
              htmlFor="email"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70 flex gap-1 items-center"
            >
              <Mail className="h-3 w-3 text-primary" />
              Email
            </Label>
            <Input
              id="email"
              placeholder="Digite seu email"
              type="email"
              onChange={(e) => {
                setData({ ...data, email: e.target.value });
              }}
              className='rounded-sm bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label
              htmlFor="phone"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70 flex gap-1 items-center"
            >
              <Phone className="h-3 w-3 text-primary" />
              Telefone
            </Label>
            <Input
              id="phone"
              placeholder="Digite seu telefone"
              type="text"
              onChange={(e) => {
                setData({ ...data, phone: e.target.value });
              }}
              className='rounded-sm bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label
              htmlFor="address"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70 flex gap-1 items-center"
            >
              <MapPin className="h-3 w-3 text-primary" />
              Endereço
            </Label>
            <Input
              id="address"
              placeholder="Digite seu endereço"
              type="text"
              onChange={(e) => {
                setData({ ...data, address: e.target.value });
              }}
              className='rounded-sm bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>

          <div className="flex flex-col gap-1">
            <Label
              htmlFor="linkedin"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70 flex gap-1 items-center"
            >
              <Link className="h-3 w-3 text-primary" />
              Linkedin
            </Label>
            <Input
              id="linkedin"
              placeholder="URL do seu Linkedin"
              type="text"
              onChange={(e) => {
                setData({ ...data, linkedin: e.target.value });
              }}
              className='rounded-sm bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>

          <div className="flex flex-col gap-1 col-span-2">
            <Label
              htmlFor="portfolio"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70 flex gap-1 items-center"
            >
              <Globe className="h-3 w-3 text-primary" />
              Website/Portfolio (Caso tenha)
            </Label>
            <Input
              id="portfolio"
              placeholder="URL website/Portfolio"
              type="text"
              onChange={(e) => {
                setData({ ...data, portfolio: e.target.value });
              }}
              className='rounded-sm bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>

          <div className="flex flex-col gap-1 col-span-2">
            <Label
              htmlFor="portfolio"
              className="text-slate-400 text-xs font-semibold cursor-not-allowed:opacity-70"
            >
              Resumo profissional
            </Label>
            <TextArea
              id="description"
              placeholder="Escreva sobre você"
              onChange={(e) => {
                setData({ ...data, portfolio: e.target.value });
              }}
              className='rounded-sm h-32 bg-slate-900 text-gray-100 placeholder:text-gray-400 focus:ring-primary focus:ring-1 focus:border-primary border-2'
            />
          </div>
        </div>
      </div>
    </div>
  );
}
