import { createWidget, widget, align, text_style, prop, createKeyboard, inputType, deleteKeyboard } from '@zos/ui'
import { BasePage } from '@zeppos/zml/base-page'

Page(
  BasePage({
    build() {
      const textWidget = createWidget(widget.TEXT, {
        x: 20, y: 95, w: 350, h: 310,
        color: 0xffffff, text_size: 24,
        align_h: align.LEFT, align_v: align.TOP,
        text_style: text_style.WRAP,
        text: 'Нажми «Спросить», чтобы задать вопрос ИИ.'
      })

      createWidget(widget.BUTTON, {
        x: 45, y: 25, w: 300, h: 56, radius: 28,
        normal_color: 0x1e88e5, press_color: 0x1565c0,
        text: 'Спросить ИИ', text_size: 24,
        click_func: () => {
          createKeyboard({
            inputType: inputType.NORMAL,
            onComplete: (_, result) => {
              deleteKeyboard()
              const q = (result.data || '').trim()
              if (!q) return
              textWidget.setProperty(prop.TEXT, 'Думаю...')
              this.request({ method: 'ASK_AI', params: { question: q } })
                .then((res) => textWidget.setProperty(prop.TEXT, res.answer || 'Нет ответа'))
                .catch(() => textWidget.setProperty(prop.TEXT, 'Нет связи с телефоном'))
            },
            onCancel: () => deleteKeyboard()
          })
        }
      })
    }
  })
)
