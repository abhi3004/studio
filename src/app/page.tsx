import Image from 'next/image';
import { CreateBoardButton } from '@/components/collab-canvas/CreateBoardButton';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-1');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary">
          CollabCanvas
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
          Your real-time collaborative whiteboard. Draw, create shapes, and connect ideas with your team instantly.
        </p>
        <div className="mt-8">
          <CreateBoardButton />
        </div>
      </div>
      {heroImage && (
        <div className="mt-12 w-full max-w-4xl">
          <div className="aspect-[16/9] relative rounded-xl shadow-2xl overflow-hidden border-4 border-card">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          </div>
        </div>
      )}
    </main>
  );
}
