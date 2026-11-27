<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Inquilinos</h1>
      <p class="mt-1 text-sm text-muted">
        Cadastro completo de inquilinos e locatários do portfólio.
      </p>
    </div>

    <CardComponent title="Lista de Inquilinos" subtitle="Pesquise por nome, CPF ou e-mail" icon="users">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar inquilino..."
              class="h-9 w-48 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="Inadimplente">Inadimplente</option>
            <option value="Encerrado">Encerrado</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Novo inquilino
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} inquilino{{ selected.length === 1 ? '' : 's' }} selecionado{{ selected.length === 1 ? '' : 's' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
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
              <th class="py-3 pr-4 font-medium">Inquilino</th>
              <th class="py-3 pr-4 font-medium">CPF</th>
              <th class="py-3 pr-4 font-medium">Contato</th>
              <th class="py-3 pr-4 font-medium">Unidade atual</th>
              <th class="py-3 pr-4 font-medium">Desde</th>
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
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <div>
                    <p class="font-medium text-heading">{{ row.name }}</p>
                    <p class="text-xs text-muted">{{ row.email }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cpf }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.phone }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.unit }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.since }}</td>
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
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="8" class="py-8 text-center text-sm text-muted">
                Nenhum inquilino encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} inquilinos</span>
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
onMounted(() => ui.setPageTitle('Inquilinos'))

const rows = [
  { id: '1', name: 'Carlos Andrade', initials: 'CA', email: 'carlos.andrade@email.com', cpf: '342.871.190-05', phone: '(11) 98745-3210', unit: 'Ed. Aurora / Ap. 302', since: 'Mar/2024', status: 'Ativo' },
  { id: '2', name: 'Fernanda Lima', initials: 'FL', email: 'fernanda.lima@email.com', cpf: '521.034.870-12', phone: '(19) 99123-4567', unit: 'Vila das Flores / Casa 7', since: 'Jan/2025', status: 'Ativo' },
  { id: '3', name: 'Roberto Gomes', initials: 'RG', email: 'roberto.gomes@empresa.com', cpf: '078.345.620-88', phone: '(11) 3421-5800', unit: 'C. Empresarial / Sala 14', since: 'Jun/2023', status: 'Ativo' },
  { id: '4', name: 'Patrícia Souza', initials: 'PS', email: 'patricia.s@email.com', cpf: '890.123.450-67', phone: '(16) 97654-3210', unit: 'Res. Primavera / Ap. 101', since: 'Ago/2024', status: 'Inadimplente' },
  { id: '5', name: 'Diego Martins', initials: 'DM', email: 'diego.m@email.com', cpf: '456.789.012-34', phone: '(19) 96543-2109', unit: 'Kitnet Park / 08', since: 'Nov/2024', status: 'Ativo' },
  { id: '6', name: 'Juliana Ferreira', initials: 'JF', email: 'juliana.f@email.com', cpf: '234.567.890-11', phone: '(11) 95432-1098', unit: '—', since: 'Fev/2022', status: 'Encerrado' },
  { id: '7', name: 'André Costa', initials: 'AC', email: 'andre.costa@email.com', cpf: '678.901.234-56', phone: '(11) 94321-0987', unit: 'Ed. Aurora / Ap. 201', since: 'Abr/2026', status: 'Ativo' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase()) && !r.email.toLowerCase().includes(search.value.toLowerCase())) return false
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
  if (status === 'Inadimplente') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}
</script>
