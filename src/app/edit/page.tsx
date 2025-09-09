import { Header } from "@/components/Header";
import { Editor } from "@/components/Editor";

export default function EditPage() {
  return (
    <div className="flex flex-col h-screen bg-muted/40">
      <Header />
      <main className="flex-grow overflow-hidden">
        <Editor />
      </main>
    </div>
  );
}
