'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export function CreateBoardButton() {
  const router = useRouter();

  const handleCreateBoard = () => {
    const boardId = crypto.randomUUID();
    router.push(`/board/${boardId}`);
  };

  return (
    <Button size="lg" onClick={handleCreateBoard}>
      <Sparkles className="mr-2 h-5 w-5" />
      Create a New Board
    </Button>
  );
}
