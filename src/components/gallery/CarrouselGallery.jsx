import {useState, useEffect} from 'react'
import { motion, useMotionValue } from 'framer-motion'


const ONE_SECOND = 500;
const AUTO_DELAY = ONE_SECOND * 10;
const DRAG_BUFFER = 50;

const dragParams = {
              type: "spring",
              mass: 3,
              stiffness: 400,
              damping: 50
            }

export default function CarrouselGallery({ data }) {
  const [dragging, setDragging] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const dragX = useMotionValue(0);
  
    useEffect(() => {
    const intervalRef = setInterval(() => {
      const x = dragX.get();

      if (x === 0) {
        setImageIndex((pv) => {
          if (pv === data.length - 1) {
            return 0;
          }
          return pv + 1;
        });
      }
    }, AUTO_DELAY);

    return () => clearInterval(intervalRef);
  }, []);

  function onDragStart() {
    setDragging(true);
  }
  function onDragEnd() {
    setDragging(false);
    const x = dragX.get()
    if (x <= -DRAG_BUFFER && imageIndex < data.length - 1) {
      setImageIndex(imageIndex + 1);
    } else if (x >= DRAG_BUFFER && imageIndex > 0) {
      setImageIndex(imageIndex - 1);
    }
  }
 
  return (
    <div className='relative w-full  h-full overflow-hidden bg-neutral-950 p-8 text-white flex  items-center'>
      <motion.div 
      style={{
        x:dragX
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      transition={dragParams}
      animate={{ translateX: `-${imageIndex * 20}%` }}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className='flex justify-center  cursor-grab active:cursor-grabbing'>
        {data.map((image, index) => (
          <motion.div 
           style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            animate={{ scale: imageIndex === index ? 1 : 0.90 }}
            transition={dragParams}
            key={index} src={image} alt={`Gallery ${index}`} className=' w-[250px]  md:w-200 h-84 object-cover rounded-lg aspect-video shrink-0 bg-neutral-900  ' 
            
            />
        ))}
      </motion.div>
      <div className='absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2'>
        {data.map((_, index) => (
          <button
            key={index}
            onClick={() => setImageIndex(index)}
            className={`w-3 h-3 rounded-full ${index === imageIndex ? 'bg-white' : 'bg-gray-500'}`}
          />
        ))}
      </div>
    </div>
  )
}
