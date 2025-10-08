export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 text-black">
      <h1 className="text-4xl font-bold mb-6 text-center">About Wildlife Safety</h1>
      
      <p className="text-lg mb-6 text-center">
        Wildlife safety is essential for maintaining ecological balance.  
        Our mission is to educate, protect, and preserve natural habitats.  
        Join us in spreading awareness and creating a safer world for animals.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src="/panda.jpg" alt="Animal 1" className="rounded shadow-md w-full" />
        <img src="/lion.jpg" alt="Animal 2" className="rounded shadow-md w-full" />
        <img src="/girrafe.jpg" alt="Animal 3" className="rounded shadow-md w-full" />
      </div>
    </div>
  )
}
