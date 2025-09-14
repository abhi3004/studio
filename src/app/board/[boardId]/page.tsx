import { MainUI } from '@/components/collab-canvas/MainUI';

export default function BoardPage({ params }: { params: { boardId: string } }) {
  return (
    <div className="w-full h-screen overflow-hidden bg-background">
      <MainUI boardId={params.boardId} />
    </div>
  );
}
