import { Briefcase, Code, GraduationCap, User } from "lucide-react";
import { FormHeader } from "./components/resume/header";
import { ScrollShadow, Tabs } from "@heroui/react";
import { PersonalData } from "./components/resume/personal-data";
import { ResumePreview } from "./components/resume/resume-preview";

function App() {
  return (
    <div className="flex h-screen flex-col bg-gray-900/60 text-white">
      <FormHeader />

      <div className="flex flex-1 overflow-hidden">
        <aside className="flex w-full flex-col border-r border-gray-900/60 bg-gray-900 lg:w-[460px] xl:w-[500px]">
          <Tabs className="w-full">
            <Tabs.ListContainer className="mx-4 mt-4">
              <Tabs.List
                aria-label="Options"
                className="rounded-sm bg-gray-500/40"
              >
                <Tabs.Tab className="text-white p-1" id="data">
                  <User className="h-4 w-4" />
                  Dados
                  <Tabs.Indicator className="rounded-md bg-primary" />
                </Tabs.Tab>
                <Tabs.Tab className="text-white gap-1 flex" id="experience">
                  <Tabs.Separator />
                  <Briefcase className="h-4 w-4" />
                  Experiência
                  <Tabs.Indicator className="rounded-md bg-primary" />
                </Tabs.Tab>
                <Tabs.Tab className="text-white gap-1 flex" id="education">
                  <Tabs.Separator />
                  <GraduationCap className="h-4 w-4" />
                  Formação
                  <Tabs.Indicator className="rounded-md bg-primary" />
                </Tabs.Tab>
                <Tabs.Tab className="text-white gap-1 flex" id="skills">
                  <Tabs.Separator />
                  <Code className="h-4 w-4" />
                  Habilidades
                  <Tabs.Indicator className="rounded-md bg-primary" />
                </Tabs.Tab>
              </Tabs.List>
            </Tabs.ListContainer>

            <ScrollShadow>
              <div className="p-5 pb-10">
                <Tabs.Panel className="pt-4" id="data">
                  <PersonalData />
                </Tabs.Panel>
                <Tabs.Panel className="pt-4" id="experience">
                  <p>Track your metrics and analyze performance data.</p>
                </Tabs.Panel>
                <Tabs.Panel className="pt-4" id="education">
                  <p>Generate and download detailed reports.</p>
                </Tabs.Panel>
                <Tabs.Panel className="pt-4" id="skills">
                  <p>View your project overview and recent activity.</p>
                </Tabs.Panel>
              </div>
            </ScrollShadow>
          </Tabs>
        </aside>

        <main className="hidden flex-1 overflow-auto bg-gray-900 p-10 lg:block">
          <div className="flex min-h-full items-start justify-center">
            <ResumePreview />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
