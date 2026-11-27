<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Manutenções</h1>
      <p class="mt-1 text-sm text-muted">
        Acompanhe solicitações de manutenção — prioridade, responsável e status de atendimento.
      </p>
    </div>

    <CardComponent title="Solicitações de Manutenção" subtitle="Filtre por prioridade, imóvel ou status" icon="tool">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar chamado..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="prioridadeFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas as prioridades</option>
            <option value="Urgente">Urgente</option>
            <option value="Alta">Alta</option>
            <option value="Normal">Normal</option>
            <option value="Baixa">Baixa</option>
          </select>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Aberto">Aberto</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Aguardando peça">Aguardando peça</option>
            <option value="Concluído">Concluído</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Novo chamado
          </button>
        </div>
      </template>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Chamado</th>
              <th class="py-3 pr-4 font-medium">Descrição</th>
              <th class="py-3 pr-4 font-medium">Unidade</th>
              <th class="py-3 pr-4 font-medium">Solicitante</th>
              <th class="py-3 pr-4 font-medium">Prioridade</th>
              <th class="py-3 pr-4 font-medium">Responsável</th>
              <th class="py-3 pr-4 font-medium">Abertura</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.numero }}</td>
              <td class="py-3 pr-4">
                <p class="font-medium text-heading">{{ row.titulo }}</p>
                <p class="text-xs text-muted">{{ row.categoria }}</p>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.unidade }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.solicitante }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', prioridadeClass(row.prioridade)]">
                  {{ row.prioridade }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.responsavel }}</td>
              <td class="py-3 pr-4 text-muted text-xs">{{ row.abertura }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="edit" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">
                Nenhuma manutenção encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} chamados</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Manutenções'))

const rows = [
  { id: '1', numero: 'MNT-0541', titulo: 'Vazamento no banheiro', categoria: 'Hidráulica', unidade: 'Ed. Aurora / Ap. 302', solicitante: 'Carlos Andrade', prioridade: 'Urgente', responsavel: 'João Encanador', abertura: '26/06/2026', status: 'Em andamento' },
  { id: '2', numero: 'MNT-0542', titulo: 'Ar-condicionado sem funcionar', categoria: 'Climatização', unidade: 'C. Empresarial / Sala 14', solicitante: 'Roberto Gomes', prioridade: 'Alta', responsavel: 'Ar Frio Serviços', abertura: '25/06/2026', status: 'Aguardando peça' },
  { id: '3', numero: 'MNT-0543', titulo: 'Porta da garagem travada', categoria: 'Segurança', unidade: 'Ed. Aurora / Garagem', solicitante: 'Síndico', prioridade: 'Alta', responsavel: 'Portão Master', abertura: '24/06/2026', status: 'Aberto' },
  { id: '4', numero: 'MNT-0544', titulo: 'Pintura sala de estar', categoria: 'Pintura', unidade: 'Vila das Flores / Casa 7', solicitante: 'Fernanda Lima', prioridade: 'Normal', responsavel: 'Não atribuído', abertura: '22/06/2026', status: 'Aberto' },
  { id: '5', numero: 'MNT-0540', titulo: 'Troca de lâmpadas corredor', categoria: 'Elétrica', unidade: 'Res. Primavera / Corredor', solicitante: 'Síndico', prioridade: 'Baixa', responsavel: 'Paulo Eletricista', abertura: '20/06/2026', status: 'Concluído' },
  { id: '6', numero: 'MNT-0539', titulo: 'Janela com vidro quebrado', categoria: 'Vidraçaria', unidade: 'Kitnet Park / 08', solicitante: 'Diego Martins', prioridade: 'Normal', responsavel: 'Vidros & Cia', abertura: '18/06/2026', status: 'Concluído' },
  { id: '7', numero: 'MNT-0538', titulo: 'Infiltração no teto', categoria: 'Impermeabilização', unidade: 'Res. Primavera / Ap. 101', solicitante: 'Patrícia Souza', prioridade: 'Urgente', responsavel: 'Impermeab. SP', abertura: '15/06/2026', status: 'Em andamento' },
]

const search = ref('')
const prioridadeFilter = ref('')
const statusFilter = ref('')

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.titulo.toLowerCase().includes(search.value.toLowerCase()) && !r.unidade.toLowerCase().includes(search.value.toLowerCase())) return false
    if (prioridadeFilter.value && r.prioridade !== prioridadeFilter.value) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

function prioridadeClass(prioridade: string) {
  if (prioridade === 'Urgente') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (prioridade === 'Alta') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (prioridade === 'Normal') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}

function statusClass(status: string) {
  if (status === 'Concluído') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em andamento') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Aguardando peça') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}
</script>
