export interface Chamado {
  id: number;
  solicitante: string;
  titulo: string;
  descricao: string;
  setor: string;
  prioridade: string;
  tecnicoResponsavel: string;
  status: string;
  dataAbertura: string;
  dataFinalizacao?: string;
  observacao?: string;
}
