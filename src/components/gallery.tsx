import Image from "next/image";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {images.map((image, index) => (
        <div key={`${image}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900">
          <Image src={image} alt={`${title} architecture project gallery image ${index + 1}`} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
        </div>
      ))}
    </div>
  );
}
