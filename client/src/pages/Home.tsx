import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Calendar, MapPin, Music, Music2, CheckCircle2 } from 'lucide-react';
import music from "../assets/music/anbil_avan.mp3";
import ThreeScene from '../components/ThreeScene';
import WelcomeDoor from '../components/WelcomeDoor';
import { useForm } from 'react-hook-form';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';



// Image imports
import story1 from '../assets/images/story-1.png';
import galleryRings from '../assets/images/animi.png';
import galleryDecor from '../assets/images/animi2.png';
import galleryVenue from '../assets/images/rose1.png';



export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // const playMusic = () => {
  //   if (audioRef.current) {
  //     audioRef.current.play();
  //   }
  // };


  useEffect(() => {
    const startMusic = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
      document.removeEventListener("click", startMusic);
    };

    document.addEventListener("click", startMusic);
  }, []);

  
  
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Target date: April 12, 2026
    const targetDate = new Date('April 12, 2026 00:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const form = useForm({
    defaultValues: {
      name: '',
      guests: '1',
      message: ''
    }
  });

  const onSubmit = (data: any) => {
    toast({
      title: "RSVP Received",
      description: "Thank you for letting us know! We can't wait to see you.",
    });
    form.reset();
  };

  // const toggleMusic = () => {
  //   setIsPlaying(!isPlaying);
  //   // Note: In a real app, an actual HTMLAudioElement would be played here.
  //   // Modern browsers block autoplay, so we tie it to this user interaction.
  //   if (!isPlaying) {
  //     toast({ title: "Playing romantic background music..." });
  //     <audio autoPlay loop>
  //       <source src={music} type="audio/mpeg" />
  //     </audio>
  //   } else {
  //     toast({ title: "Music paused." });
  //   }
  // };

  return (
    <div className="relative min-h-screen selection:bg-[#D4AF37]/30">
      <WelcomeDoor />
      <ThreeScene />
      <>
        {/* <audio autoPlay loop>
          <source src={music} type="audio/mpeg" />
        </audio> */}

        {/* rest of your website */}
        <audio ref={audioRef} loop>
          <source src={music} type="audio/mpeg" />
        </audio>
      </>

      {/* Floating Music Toggle */}
      {/* <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-40 bg-[#FAF9F6] border border-[#D4AF37]/50 rounded-full p-4 shadow-lg text-[#D4AF37] hover:bg-[#F3E5AB] transition-colors"
      >
        {isPlaying ? <Music className="w-5 h-5 animate-pulse" /> : <Music2 className="w-5 h-5" />}
      </button> */}

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center px-4"
        >
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 1 }}
            className="text-sm sm:text-base md:text-lg text-[#D4AF37] tracking-[0.3em] uppercase mb-6"
          >
            We're Getting Engaged
          </motion.h3>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 4, duration: 1.5 }}
            className="font-script text-6xl sm:text-8xl md:text-9xl text-[#333333] mb-4"
          >
            Rishi Ragav
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4.5, duration: 1 }}
            className="font-serif italic text-3xl sm:text-5xl text-[#D4AF37] my-2"
          >
            &
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 5, duration: 1.5 }}
            className="font-script text-6xl sm:text-8xl md:text-9xl text-[#333333]"
          >
            Timple Ishwarya
          </motion.h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 6, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10"
        >
          <span className="text-xs uppercase tracking-widest text-[#333333] mb-2 font-light">Scroll Down</span>
          <ChevronDown className="w-6 h-6 text-[#D4AF37] animate-bounce" />
        </motion.div>
      </section>

      {/* Families Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl text-[#333333] mb-4">With the Blessings of Our Families</h2>
            <p className="font-serif italic text-lg md:text-xl text-[#666666] mb-16">
              “Together with our beloved families, we invite you to celebrate our engagement.”
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-shadow duration-500"
            >
              <h3 className="text-xl tracking-widest uppercase text-[#D4AF37] mb-6">Groom's Family</h3>
              <div className="space-y-2">
                <p className="text-lg"><span className="text-[#666] italic mr-2">Father</span> Mr. Ramesh Arumugam</p>
                <p className="text-lg"><span className="text-[#666] italic mr-2">Mother</span> Mrs. Gayathri Ramesh</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-shadow duration-500"
            >
              <h3 className="text-xl tracking-widest uppercase text-[#D4AF37] mb-6">Bride's Family</h3>
              <div className="space-y-2">
                <p className="text-lg"><span className="text-[#666] italic mr-2">Father</span> Mr.V Prabhakaran</p>
                <p className="text-lg"><span className="text-[#666] italic mr-2">Mother</span> Mrs.P Kamini</p>
                 <p className="text-lg"><span className="text-[#666] italic mr-2">Brother</span> Yashwanth Prabhakaran</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-20 relative z-10 bg-[#FAF9F6]/80 backdrop-blur-sm border-y border-[#D4AF37]/20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-sm tracking-[0.3em] uppercase text-[#D4AF37] mb-10">April 12, 2026</h2>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds }
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border shadow-sm border-[#D4AF37]/30 flex items-center justify-center bg-white/50 mb-3 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[#D4AF37]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <span className="text-3xl sm:text-4xl font-serif text-[#333] relative z-10">{item.value}</span>
                </div>
                <span className="text-xs uppercase tracking-widest text-[#666]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Love Story (Arranged Marriage concept) */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#333333] mb-4">Two Families, One Beautiful Beginning</h2>
            <div className="w-24 h-[1px] bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-t-full overflow-hidden shadow-xl aspect-[3/4]"
            >
              <img src={story1} alt="Couple Silhouette" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </motion.div>

            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="pl-6 border-l border-[#D4AF37]/40 relative"
              >
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#D4AF37]"></div>
                <h3 className="text-xl text-[#333] mb-2">The Introduction</h3>
                <p className="text-[#666] leading-relaxed">
                  It started with a simple conversation between our families. What began as a traditional introduction quickly evolved into an extraordinary connection. Sometimes, the best love stories are the ones beautifully arranged by destiny
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="pl-6 border-l border-[#D4AF37]/40 relative"
              >
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#D4AF37]"></div>
                <h3 className="text-xl text-[#333] mb-2">The First Meeting</h3>
                <p className="text-[#666] leading-relaxed">
                  When we finally met, the awkwardness melted away into hours of endless conversation. A traditional setup blossomed into genuine friendship, proving that love often finds its way in the most expected of arrangements.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="pl-6 border-l border-[#D4AF37]/40 relative"
              >
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#D4AF37]"></div>
                <h3 className="text-xl text-[#333] mb-2">The Decision</h3>
                <p className="text-[#666] leading-relaxed">
                  We realized we shared the same values, dreams, and endless amounts of laughter. With the blessings of our loved ones, we decided to embark on this beautiful journey of life together.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="py-24 px-6 relative z-10 bg-[#333333] text-[#FAF9F6]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl text-[#D4AF37] mb-8">When & Where</h2>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-2xl mb-2">The Engagement</h3>
                    <p className="text-[#CCC] mb-1">Sunday, April 12, 2026</p>
                    <p className="text-[#CCC]">Muhurtham: 10:30 AM - 12:00 AM</p>
                    <p className="text-[#CCC]">Lunch: 12:00 PM Onwards</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-2xl mb-2">The Venue</h3>
                    <p className="text-[#CCC] mb-1">Lakshayamm Veg Restaurant Ecr</p>
                    <p className="text-[#CCC] mb-4">7th Avenue, Panaiyur<br/>Chennai - 600119, Tamil Nadu</p>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-block border-b border-[#D4AF37] text-[#D4AF37] pb-1 hover:text-white hover:border-white transition-colors uppercase tracking-widest text-xs"
                    >
                      View on Map
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-2xl">
              {/* Fallback to simple iframe map for aesthetics */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.373649033625!2d80.2428631748398!3d12.883678487423694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b006ab9c349%3A0xe82e87f9963a6cd3!2sLakshyamm%20Veg%20Restaurant%20ECR!5e0!3m2!1sen!2sin!4v1772627105015!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(0.5)' }} 
                allowFullScreen={false} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" 
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[#333333] mb-4">Glimpses of Joy</h2>
            <div className="w-24 h-[1px] bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[250px]">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="col-span-1 sm:col-span-2 row-span-2 rounded-xl overflow-hidden shadow-md cursor-pointer relative group"
            >
              <img src={galleryRings} alt="Rings" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="rounded-xl overflow-hidden shadow-md cursor-pointer relative group"
            >
              <img src={galleryDecor} alt="Decor" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="rounded-xl overflow-hidden shadow-md cursor-pointer relative group"
            >
              <img src={galleryVenue} alt="Venue" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F8E5E5] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-10">
              <h2 className="text-4xl text-[#333333] mb-4">Join Us</h2>
              <p className="text-[#666] italic font-serif">Kindly let us know if you can make it to our special day.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase tracking-wider text-xs text-[#333]">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Mr. & Mrs. " {...field} className="bg-white/50 border-[#D4AF37]/30 focus-visible:ring-[#D4AF37]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="guests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase tracking-wider text-xs text-[#333]">Number of Guests</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" max="10" {...field} className="bg-white/50 border-[#D4AF37]/30 focus-visible:ring-[#D4AF37]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase tracking-wider text-xs text-[#333]">Message for the Couple (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Looking forward to celebrating with you!" 
                          className="resize-none bg-white/50 border-[#D4AF37]/30 focus-visible:ring-[#D4AF37] min-h-[100px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full bg-[#D4AF37] hover:bg-[#B89600] text-white py-6 text-lg tracking-widest uppercase rounded-md shadow-lg shadow-[#D4AF37]/30 transition-all hover:shadow-[#D4AF37]/50">
                  Send RSVP
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center relative z-10 border-t border-[#D4AF37]/20">
        <p className="font-script text-3xl text-[#333] mb-2">R & T</p>
        <p className="text-xs uppercase tracking-widest text-[#666]">12.04.2026</p>
      </footer>
    </div>
  );
}
