import { gsap } from "gsap";
import { useEffect, useRef } from "react";

interface CrowdCanvasProps {
  src: string;
  rows?: number;
  cols?: number;
  className?: string;
}

export default function CrowdCanvas({ src, rows = 15, cols = 7, className }: CrowdCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const randomRange = (min: number, max: number) => min + Math.random() * (max - min);
    const randomIndex = (a: any[]) => (Math.random() * a.length) | 0;
    const removeFromArray = (a: any[], i: number) => a.splice(i, 1)[0];
    const removeItemFromArray = (a: any[], item: any) => removeFromArray(a, a.indexOf(item));
    const removeRandomFromArray = (a: any[]) => removeFromArray(a, randomIndex(a));
    const getRandomFromArray = (a: any[]) => a[randomIndex(a)];

    const stage = { width: 0, height: 0 };
    const allPeeps: any[] = [];
    const availablePeeps: any[] = [];
    const crowd: any[] = [];

    const resetPeep = ({ peep }: any) => {
      const direction = Math.random() > 0.5 ? 1 : -1;
      const offsetY = 100 - 250 * gsap.parseEase("power2.in")(Math.random());
      const startY = stage.height - peep.height + offsetY;
      let startX: number, endX: number;
      if (direction === 1) {
        startX = -peep.width; endX = stage.width; peep.scaleX = 1;
      } else {
        startX = stage.width + peep.width; endX = 0; peep.scaleX = -1;
      }
      peep.x = startX; peep.y = startY; peep.anchorY = startY;
      return { startX, startY, endX };
    };

    const normalWalk = ({ peep, props }: any) => {
      const { startY, endX } = props;
      const xDuration = 10;
      const yDuration = 0.25;
      const tl = gsap.timeline();
      tl.timeScale(randomRange(0.5, 1.5));
      tl.to(peep, { duration: xDuration, x: endX, ease: "none" }, 0);
      tl.to(peep, { duration: yDuration, repeat: xDuration / yDuration, yoyo: true, y: startY - 10 }, 0);
      return tl;
    };

    const createPeep = ({ image, rect }: any) => {
      const peep: any = {
        image, rect: [], width: 0, height: 0, x: 0, y: 0, anchorY: 0, scaleX: 1, walk: null,
        setRect(r: number[]) { peep.rect = r; peep.width = r[2]; peep.height = r[3]; },
        render(c: CanvasRenderingContext2D) {
          c.save(); c.translate(peep.x, peep.y); c.scale(peep.scaleX, 1);
          c.drawImage(peep.image, peep.rect[0], peep.rect[1], peep.rect[2], peep.rect[3], 0, 0, peep.width, peep.height);
          c.restore();
        },
      };
      peep.setRect(rect);
      return peep;
    };

    const img = document.createElement("img");
    img.crossOrigin = "anonymous";

    const createPeeps = () => {
      const { naturalWidth: width, naturalHeight: height } = img;
      const total = rows * cols;
      const rectWidth = width / rows;
      const rectHeight = height / cols;
      for (let i = 0; i < total; i++) {
        allPeeps.push(createPeep({
          image: img,
          rect: [(i % rows) * rectWidth, ((i / rows) | 0) * rectHeight, rectWidth, rectHeight],
        }));
      }
    };

    const addPeepToCrowd = () => {
      const peep = removeRandomFromArray(availablePeeps);
      const walk = getRandomFromArray([normalWalk])({
        peep, props: resetPeep({ peep, stage }),
      }).eventCallback("onComplete", () => {
        removeItemFromArray(crowd, peep);
        availablePeeps.push(peep);
        addPeepToCrowd();
      });
      peep.walk = walk;
      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);
      return peep;
    };

    const initCrowd = () => {
      while (availablePeeps.length) addPeepToCrowd().walk.progress(Math.random());
    };

    const render = () => {
      if (!canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(devicePixelRatio, devicePixelRatio);
      crowd.forEach((p) => p.render(ctx));
      ctx.restore();
    };

    const resize = () => {
      if (!canvas) return;
      stage.width = canvas.clientWidth;
      stage.height = canvas.clientHeight;
      canvas.width = stage.width * devicePixelRatio;
      canvas.height = stage.height * devicePixelRatio;
      crowd.forEach((p) => p.walk && p.walk.kill());
      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);
      initCrowd();
    };

    const init = () => { createPeeps(); resize(); gsap.ticker.add(render); };
    img.onload = init;
    img.src = src;

    const handleResize = () => resize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      gsap.ticker.remove(render);
      crowd.forEach((p) => p.walk && p.walk.kill());
    };
  }, [src, rows, cols]);

  return <canvas ref={canvasRef} className={className} />;
}