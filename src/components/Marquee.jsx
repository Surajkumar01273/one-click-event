import Marquee from 'react-fast-marquee';

function Marque() {
  return (
    <div className='text-pink-500 bg-gray-50 text-xl border-b border-gray-300 py-1'>
      <Marquee speed={90} gradient={false}>
         Get 10% Off on Your First Balloon Decoration! | ✨ Turning Dreams into
        Elegant Celebrations✨ Where Every Detail Tells a Beautiful Story✨
        Unforgettable Decor for Unforgettable Days • Call Now: +91 8890586054 {" "}
      </Marquee>
    </div>
  );
}

export default Marque;
