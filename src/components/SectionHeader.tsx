import { motion } from 'framer-motion';
import EditorialHeader from './EditorialHeader';

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  className?: string;
}

export default function SectionHeader({ subtitle, title, className = '' }: SectionHeaderProps) {
  return (
    <motion.div 
      className={`text-center mb-16 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <EditorialHeader eyebrow={subtitle} title={title} titleClassName="text-white" />
    </motion.div>
  );
}
