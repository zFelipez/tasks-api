import { Body, Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  getTasks() {
    return 'Todas as tarefas';
  }

  createTask(id: string) {
    return 'Criando tarefa com ' + id;
  }

  updateTask(id: string, body: any) {
    return 'id:' + id + 'body:' + body;
  }

  deleteTask(id: string) {
    return 'deletando tarefa com id:' + id;
  }
}
