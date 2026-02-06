import { AlertTriangle } from 'lucide-react';

interface MedicalDisclaimerProps {
  text?: string;
}

export function MedicalDisclaimer({
  text = 'המידע המוצג במאמר זה אינו מהווה ייעוץ רפואי ואינו מחליף התייעצות עם רופא מוסמך. בכל שאלה או בעיה רפואית, יש לפנות לרופא.',
}: MedicalDisclaimerProps) {
  return (
    <div className="my-8 flex items-start gap-3 p-5 bg-amber-50 rounded-[--radius-brand] border border-amber-200">
      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      <p className="text-sm text-amber-800 leading-relaxed">{text}</p>
    </div>
  );
}
