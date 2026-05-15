import { Injectable } from '@angular/core';

export interface Chamado {
  id: number;
  solicitante: string;
  setor: string;
  titulo: string;
  descricao: string;
  prioridade: 'Baixa' | 'Média' | 'Alta' | 'Urgente';
  dataAbertura: string;
  tecnico: string;
  status: 'Aberto' | 'Em atendimento' | 'Concluído' | 'Cancelado';
  observacao: string;
}

export interface Tecnico {
  id: number;
  nome: string;
  especialidade: string;
  contato: string;
  situacao: 'Ativo' | 'Inativo';
}

@Injectable({ providedIn: 'root' })
export class DadosService {
  chamados: Chamado[] = [];
  tecnicos: Tecnico[] = [];
  private nextChamadoId = 1;
  private nextTecnicoId = 1;

  adicionarChamado(chamado: Omit<Chamado, 'id'>) {
    this.chamados.push({ ...chamado, id: this.nextChamadoId++ });
  }

  listarChamados(): Chamado[] {
    return this.chamados;
  }

  buscarChamado(id: number): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  excluirChamado(id: number) {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  atualizarStatus(id: number, status: string, observacao: string) {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status as Chamado['status'];
      chamado.observacao = observacao;
    }
  }

  adicionarTecnico(tecnico: Omit<Tecnico, 'id'>) {
    this.tecnicos.push({ ...tecnico, id: this.nextTecnicoId++ });
  }

  listarTecnicos(): Tecnico[] {
    return this.tecnicos;
  }

  excluirTecnico(id: number) {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }
}
