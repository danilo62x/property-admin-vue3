<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Imóveis</h1>
      <p class="mt-1 text-sm text-muted">
        Gerencie todos os imóveis do portfólio — filtre por tipo, cidade ou status.
      </p>
    </div>

    <CardComponent title="Portfólio de Imóveis" subtitle="Clique em um imóvel para ver detalhes" icon="home">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar imóvel..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="tipoFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os tipos</option>
            <option value="Apartamento">Apartamento</option>
            <option value="Casa">Casa</option>
            <option value="Comercial">Comercial</option>
            <option value="Kitnet">Kitnet</option>
          </select>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
            <option value="Em reforma">Em reforma</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Novo imóvel
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'imóvel' : 'imóveis' }} selecionado{{ selected.length === 1 ? '' : 's' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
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
              <th class="py-3 pr-4 font-medium">Imóvel</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
              <th class="py-3 pr-4 font-medium">Cidade</th>
              <th class="py-3 pr-4 font-medium">Unidades</th>
              <th class="py-3 pr-4 font-medium">Ocupação</th>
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
                  <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                    <IconBase name="home" :size="18" />
                  </span>
                  <div>
                    <p class="font-medium text-heading">{{ row.name }}</p>
                    <p class="text-xs text-muted">{{ row.address }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.tipo }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.city }}</td>
              <td class="py-3 pr-4 text-heading font-medium">{{ row.units }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-2">
                  <div class="h-1.5 w-20 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div
                      class="h-full rounded-full transition-all"
                      :class="row.ocupacao >= 90 ? 'bg-success-500' : row.ocupacao >= 70 ? 'bg-warning-500' : 'bg-error-500'"
                      :style="{ width: row.ocupacao + '%' }"
                    />
                  </div>
                  <span class="text-xs text-muted">{{ row.ocupacao }}%</span>
                </div>
              </td>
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
                Nenhum imóvel encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} imóveis</span>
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
onMounted(() => ui.setPageTitle('Imóveis'))

const rows = [
  { id: '1', name: 'Ed. Aurora', address: 'R. das Flores, 320 — Centro', tipo: 'Apartamento', city: 'São Paulo / SP', units: 24, ocupacao: 96, status: 'Ativo' },
  { id: '2', name: 'Vila das Flores', address: 'Av. Parque Verde, 88', tipo: 'Casa', city: 'Campinas / SP', units: 8, ocupacao: 88, status: 'Ativo' },
  { id: '3', name: 'Centro Empresarial Alfa', address: 'Av. Paulista, 1450 — Cj 12', tipo: 'Comercial', city: 'São Paulo / SP', units: 16, ocupacao: 75, status: 'Ativo' },
  { id: '4', name: 'Res. Primavera', address: 'Rua Ipê Amarelo, 55', tipo: 'Apartamento', city: 'Ribeirão Preto / SP', units: 32, ocupacao: 91, status: 'Ativo' },
  { id: '5', name: 'Kitnet Park', address: 'R. dos Estudantes, 12', tipo: 'Kitnet', city: 'Campinas / SP', units: 16, ocupacao: 69, status: 'Ativo' },
  { id: '6', name: 'Galpão Industrial Norte', address: 'Rod. Anhanguera km 45', tipo: 'Comercial', city: 'Hortolândia / SP', units: 4, ocupacao: 50, status: 'Em reforma' },
  { id: '7', name: 'Sobrados Jardim', address: 'Rua Cambuci, 200', tipo: 'Casa', city: 'São Paulo / SP', units: 6, ocupacao: 83, status: 'Ativo' },
  { id: '8', name: 'Flat Metropolitan', address: 'Rua Augusta, 900', tipo: 'Apartamento', city: 'São Paulo / SP', units: 20, ocupacao: 0, status: 'Inativo' },
]

const search = ref('')
const tipoFilter = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase()) && !r.address.toLowerCase().includes(search.value.toLowerCase())) return false
    if (tipoFilter.value && r.tipo !== tipoFilter.value) return false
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
  if (status === 'Em reforma') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}
</script>
