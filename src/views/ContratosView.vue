<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Contratos</h1>
      <p class="mt-1 text-sm text-muted">
        Gerencie contratos de locação — vigência, reajuste e status de pagamento.
      </p>
    </div>

    <CardComponent title="Contratos de Locação" subtitle="Filtre por status ou vencimento próximo" icon="file-text">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar contrato..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="A vencer">A vencer</option>
            <option value="Inadimplente">Inadimplente</option>
            <option value="Encerrado">Encerrado</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Novo contrato
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} contrato{{ selected.length === 1 ? '' : 's' }} selecionado{{ selected.length === 1 ? '' : 's' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar PDF</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Encerrar</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  @change="toggleAll"
                />
              </th>
              <th class="py-3 pr-4 font-medium">Nº Contrato</th>
              <th class="py-3 pr-4 font-medium">Inquilino</th>
              <th class="py-3 pr-4 font-medium">Unidade</th>
              <th class="py-3 pr-4 font-medium">Aluguel</th>
              <th class="py-3 pr-4 font-medium">Vigência</th>
              <th class="py-3 pr-4 font-medium">Próx. venc.</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input
                  type="checkbox"
                  v-model="selected"
                  :value="row.id"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.numero }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.inquilino }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.unidade }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.aluguel }}</td>
              <td class="py-3 pr-4 text-muted text-xs">{{ row.inicio }} → {{ row.fim }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.vencimento }}</td>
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
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Baixar PDF">
                    <IconBase name="download" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">
                Nenhum contrato encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} contratos</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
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
onMounted(() => ui.setPageTitle('Contratos'))

const rows = [
  { id: '1', numero: 'CTR-2024-0112', inquilino: 'Carlos Andrade', unidade: 'Ed. Aurora / Ap. 302', aluguel: '2.850,00', inicio: 'Mar/2024', fim: 'Mar/2026', vencimento: '10/07/2026', status: 'Ativo' },
  { id: '2', numero: 'CTR-2025-0023', inquilino: 'Fernanda Lima', unidade: 'Vila das Flores / Casa 7', aluguel: '1.900,00', inicio: 'Jan/2025', fim: 'Jan/2027', vencimento: '05/07/2026', status: 'A vencer' },
  { id: '3', numero: 'CTR-2023-0087', inquilino: 'Roberto Gomes', unidade: 'C. Empresarial / Sala 14', aluguel: '4.200,00', inicio: 'Jun/2023', fim: 'Jun/2026', vencimento: '15/07/2026', status: 'A vencer' },
  { id: '4', numero: 'CTR-2024-0201', inquilino: 'Patrícia Souza', unidade: 'Res. Primavera / Ap. 101', aluguel: '1.600,00', inicio: 'Ago/2024', fim: 'Ago/2026', vencimento: '01/06/2026', status: 'Inadimplente' },
  { id: '5', numero: 'CTR-2024-0345', inquilino: 'Diego Martins', unidade: 'Kitnet Park / 08', aluguel: '980,00', inicio: 'Nov/2024', fim: 'Nov/2026', vencimento: '20/07/2026', status: 'Ativo' },
  { id: '6', numero: 'CTR-2026-0008', inquilino: 'André Costa', unidade: 'Ed. Aurora / Ap. 201', aluguel: '3.100,00', inicio: 'Abr/2026', fim: 'Abr/2028', vencimento: '10/08/2026', status: 'Ativo' },
  { id: '7', numero: 'CTR-2022-0055', inquilino: 'Juliana Ferreira', unidade: '—', aluguel: '1.450,00', inicio: 'Fev/2022', fim: 'Fev/2024', vencimento: '—', status: 'Encerrado' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.inquilino.toLowerCase().includes(search.value.toLowerCase()) && !r.numero.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'A vencer') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (status === 'Inadimplente') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}
</script>
