
export type Objective = 
  | 'economizar tempo'
  | 'economizar dinheiro'
  | 'ganhar clareza'
  | 'ganhar performance'
  | 'reduzir erro'
  | 'cuidado/saúde'
  | 'outro';

export type ReviewFrequency = 
  | 'diária'
  | 'semanal'
  | 'mensal'
  | 'por evento'
  | 'outro';

export interface CemorFormData {
  tema: string;
  persona: string;
  objetivo: Objective;
  entradas: string[];
  revisao: ReviewFrequency;
  limitacoes: string;
}

export type OfferTime = '7' | '14' | '21' | '30';
export type OfferFormat = 'assinatura' | 'pagamento único' | 'turma fundadora';

export interface OfferFormData {
  nome: string;
  persona: string;
  dor: string;
  promessa: string;
  prazo: OfferTime;
  formato: OfferFormat;
  entregaveis: string[];
}

export type EditorialTone = 'direto' | 'humor sutil' | 'educativo' | 'bastidor' | 'opinião';

export interface EditorialFormData {
  keywords: string;
  persona: string;
  plataformas: string[];
  tom: EditorialTone;
}

export interface MetaPrompt {
  id: string;
  timestamp: number;
  isFavorite: boolean;
  cemor: CemorFormData;
  offer: OfferFormData;
  editorial: EditorialFormData;
  cemorOutput?: string;
  offerOutput?: string;
  editorialOutput?: string;
}

export type TabId = 'cemor' | 'oferta' | 'editorial' | 'historico' | 'admin';

export interface TabProps {
  isActive: boolean;
}
