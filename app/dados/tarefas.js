import alpineCow from '../assets/images/alpine-cow.jpg';
import switzerland from '../assets/images/switzerland.jpg';
import task1 from '../assets/images/task1.jpg';
import task2 from '../assets/images/task2.jpg';

const tarefas = [
  {
    id: 1,
    title: 'Estudar React Native',
    description: 'Revisar componentes, props e estados para a aula da semana.',
    status: 'Pendente',
    photo: alpineCow,
  },
  {
    id: 2,
    title: 'Criar atividade prática',
    description: 'Montar um exercício com FlatList e componentes reutilizáveis.',
    status: 'Concluída',
    photo: task1,
  },
  {
    id: 3,
    title: 'Atualizar material da turma',
    description: 'Adicionar exemplos com mock de dados e imagens online.',
    status: 'Pendente',
    photo: task2,
  },
  {
    id: 4,
    title: 'Publicar projeto no Git',
    description: 'Subir a versão inicial do app com README de instruções.',
    status: 'Concluída',
    photo: switzerland,
  },
];

export default tarefas;
