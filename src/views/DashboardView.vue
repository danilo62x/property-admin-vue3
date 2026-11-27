<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral do portfólio de imóveis — {{ new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }) }}.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Novo contrato
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="Imóveis Ativos" value="48" icon="home" accent="brand" trend="up" trend-value="4,2%" />
      <StatsCard title="Unidades Ocupadas" value="134 / 156" icon="building" accent="success" trend="up" trend-value="3,8%" />
      <StatsCard title="Receita Mensal" value="R$ 127.840" icon="dollar" accent="warning" trend="up" trend-value="6,1%" />
      <StatsCard title="Contratos Ativos" value="134" icon="file-text" accent="info" trend="down" trend-value="1,5%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="Receita de aluguéis" subtitle="Competência mensal — 2026" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in revenueChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-24 text-right text-sm font-medium text-heading">
              R$ {{ row.amount }}
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Status de ocupação" subtitle="Por tipo de imóvel" icon="home">
        <ul class="space-y-4">
          <li v-for="src in occupancyBreakdown" :key="src.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="src.bg"
              >
                {{ src.label.charAt(0) }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ src.label }}</p>
                <p class="text-xs text-muted">{{ src.units }} unidades</p>
              </div>
            </div>
            <span
              class="text-xs font-semibold"
              :class="src.rate >= 90 ? 'text-success-600' : src.rate >= 70 ? 'text-warning-600' : 'text-error-500'"
            >
              {{ src.rate }}%
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Contratos recentes" subtitle="Últimas movimentações registradas" icon="file-text">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Inquilino</th>
              <th class="py-3 pr-4 font-medium">Imóvel / Unidade</th>
              <th class="py-3 pr-4 font-medium">Aluguel</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Vencimento</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in recentContracts" :key="row.id" class="text-body">
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="text-heading">{{ row.name }}</span>
                </div>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.unit }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.amount }}</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    statusClass(row.status),
                  ]"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.due }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard'))

const revenueChart = [
  { label: 'Jan', value: 68, amount: '112.340' },
  { label: 'Fev', value: 72, amount: '118.900' },
  { label: 'Mar', value: 65, amount: '106.750' },
  { label: 'Abr', value: 80, amount: '121.500' },
  { label: 'Mai', value: 88, amount: '124.320' },
  { label: 'Jun', value: 78, amount: '127.840' },
]

const occupancyBreakdown = [
  { label: 'Apartamento', units: '68 / 72', rate: 94, bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Casa', units: '24 / 28', rate: 86, bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Comercial', units: '31 / 40', rate: 78, bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Kitnet', units: '11 / 16', rate: 69, bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
]

const recentContracts = [
  { id: 1, name: 'Carlos Andrade', initials: 'CA', unit: 'Ed. Aurora / Ap. 302', amount: '2.850,00', status: 'Ativo', due: '10/07/2026' },
  { id: 2, name: 'Fernanda Lima', initials: 'FL', unit: 'Vila das Flores / Casa 7', amount: '1.900,00', status: 'A vencer', due: '05/07/2026' },
  { id: 3, name: 'Roberto Gomes', initials: 'RG', unit: 'Centro Empresarial / Sala 14', amount: '4.200,00', status: 'Ativo', due: '15/07/2026' },
  { id: 4, name: 'Patrícia Souza', initials: 'PS', unit: 'Res. Primavera / Ap. 101', amount: '1.600,00', status: 'Inadimplente', due: '01/06/2026' },
  { id: 5, name: 'Diego Martins', initials: 'DM', unit: 'Kitnet Park / 08', amount: '980,00', status: 'Ativo', due: '20/07/2026' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'A vencer') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
