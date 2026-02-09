'use strict'

function DomElement(selector, height, width, bg, fontSize) {
    this.selector = selector
    this.height = height
    this.width = width
    this.bg = bg
    this.fontSize = fontSize

    this.createElement = function () {
        let element
        if (this.selector[0] == '.') {
            element = document.createElement('div')
            element.classList.add(this.selector.slice(1))
        } else if (this.selector[0] == '#') {
            element = document.createElement('p')
            element.setAttribute('id', this.selector.slice(1))
        }

        element.style.cssText = `height:${this.height}; width:${this.width}; background:${this.bg}; font-size:${this.fontSize}`
        element.textContent = 'Внутрь созданного блока записывать любой текст. Метод записи может быть любым.'

        return element
    }
}

const message1 = new DomElement('.message', '100px', '200px', 'red', '18px')
document.querySelector('body').append(message1.createElement())

const message2 = new DomElement('#message', '200px', '100px', 'green', '12px')
document.querySelector('body').append(message2.createElement())