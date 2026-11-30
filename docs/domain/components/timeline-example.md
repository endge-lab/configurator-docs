---
description: "Цельный Component SFC для TimelineChart: дерево строк, два масштаба, вариант балки, тултипы и метки."
---

# Пример TimelineChart для обслуживания ресурсов

Скопируйте весь SFC в новый **Timeline Chart**, откройте Preview и выберите окно, содержащее даты из mock-данных. В приложении передайте `timeline` через `.withProps(...)` в Composition. Подключите `.persist({ key: 'maintenance-chart' })` для пользовательских меток.

- В колонке **Ресурс** раскройте категории. У задержанной задачи при ширине от 84 px появляется отдельный макет и его тултип. У обычной задачи действует тултип рецепта.
- Наведите курсор на заголовок **Ресурс**, затем на **Категория**. Глобальное правило относится только к первому заголовку.
- Сравните окно до суток и более длинное окно. В коротком окне настроены деления и скрыта нижняя строка. В длинном используются полосы.
- Alt + клик ставит ручную метку. Интервал от текущего момента виден, если окно охватывает настоящее или будущее. Фиксированные исторические mock-данные не меняются с датой открытия.

См. [настройки](./timeline-settings), [рецепты](./timeline-recipes), [тултипы и метки](./timeline-overlays) и [работу с MCP](/agents/timeline).

```vue
<script setup lang="ts">
const props = defineProps<{ timeline: unknown }>()

definePreviewProps({
  timeline: {
    groups: [
      { id: 'pump-01', title: 'Насос P-01', category: 'Оборудование' },
      { id: 'van-07', title: 'Фургон V-07', category: 'Транспорт' },
    ],
    tasks: [
      {
        id: 'maint-pump',
        groupId: 'pump-01',
        kind: 'maintenance',
        title: 'Плановое ТО',
        delayMs: 0,
        startTime: 1794988800000,
        endTime: 1794996000000,
      },
      {
        id: 'maint-van-late',
        groupId: 'van-07',
        kind: 'maintenance',
        title: 'Замена фильтра',
        delayMs: 1800000,
        startTime: 1794990600000,
        endTime: 1795001400000,
      },
    ],
  },
})
</script>

<template>
  <TimelineChart
    ref="chart"
    :data="props.timeline"
    :columns='[
  {
    "id": "resource",
    "field": "title",
    "title": "Ресурс",
    "width": 190
  },
  {
    "id": "category",
    "field": "category",
    "title": "Категория",
    "width": 130
  }
]'
    :grouping='{
  "mode": "levels",
  "levels": [
    {
      "field": "category"
    }
  ],
  "defaultExpanded": true,
  "disclosureColumnId": "resource"
}'
    :options='{
  "timezone": "Europe/Moscow",
  "timeScale": {
    "enabled": true,
    "zoomLevels": [
      {
        "maxVisibleDurationMs": 86400000,
        "preset": "ticks",
        "major": {
          "step": {
            "count": 1,
            "unit": "hour"
          },
          "format": {
            "hour": "2-digit",
            "minute": "2-digit"
          },
          "labelTemplate": "{time}"
        },
        "minor": {
          "step": {
            "count": 15,
            "unit": "minute"
          },
          "format": {},
          "visible": false
        }
      },
      {
        "preset": "bands",
        "major": {
          "step": {
            "count": 1,
            "unit": "day"
          },
          "format": {
            "day": "numeric",
            "month": "short"
          }
        },
        "minor": {
          "step": {
            "count": 6,
            "unit": "hour"
          },
          "format": {
            "hour": "2-digit"
          }
        }
      }
    ]
  },
  "ungroupedPanel": {
    "enabled": false
  },
  "tasks": {
    "height": 26,
    "rowGap": 4
  }
}'
    :tooltip-settings='{
  "rules": [
    {
      "id": "resource-header-only",
      "area": "group-header",
      "when": "$timeline.pointer.columnId === \"resource\"",
      "name": "Заголовок ресурса",
      "width": 180,
      "radius": 6,
      "padding": 8,
      "background": "#172554",
      "content": {
        "format": "text",
        "value": "Название выбранного ресурса"
      }
    }
  ]
}'
    :marker-settings='{
  "configured": [
    {
      "id": "from-now-forward",
      "kind": "range",
      "time": {
        "expression": "$timeline.time.now"
      },
      "openEnd": true,
      "visual": {
        "fill": "#0f766e",
        "opacity": 0.12,
        "startStroke": {
          "color": "#0f766e",
          "width": 1,
          "style": "dashed"
        },
        "startLabel": {
          "preset": "badge",
          "text": "Сейчас",
          "offsetX": 6,
          "offsetY": 0
        }
      }
    }
  ],
  "personalVariants": [
    {
      "id": "manual-note",
      "name": "Ручная отметка",
      "kind": "line",
      "closable": true,
      "trigger": [
        {
          "event": "pointerdown",
          "button": 0,
          "modifiers": {
            "alt": true
          }
        }
      ],
      "visual": {
        "startLabel": {
          "preset": "diamond",
          "color": "#7c3aed",
          "size": 10
        }
      }
    }
  ]
}'
  >
    <TimelineTaskRecipe
      id="maintenance"
      name="Обслуживание"
      target="task"
      kind="maintenance"
      :recipe='{
  "layout": {
    "id": "body",
    "type": "rect",
    "fill": "#2563eb"
  },
  "baseTooltip": {
    "name": "Задача обслуживания",
    "width": 190,
    "radius": 6,
    "padding": 8,
    "background": "#1e3a8a",
    "content": {
      "format": "text",
      "value": "Работы по плану обслуживания"
    }
  },
  "variants": [
    {
      "id": "late-wide",
      "name": "Просрочка на широкой балке",
      "when": "$task.delayMs > 0",
      "minWidthPx": 84,
      "recipe": {
        "layout": {
          "id": "late-body",
          "blockId": "late-status",
          "type": "rect",
          "fill": "#dc2626"
        }
      },
      "tooltip": {
        "name": "Просроченное обслуживание",
        "width": 210,
        "radius": 6,
        "padding": 8,
        "background": "#7f1d1d",
        "content": {
          "format": "text",
          "value": "Срок обслуживания превышен"
        }
      }
    }
  ]
}'
    />
  </TimelineChart>
</template>
```
