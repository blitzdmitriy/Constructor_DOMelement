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
        element.textContent = '123.'

        return element
    }
}

const message1 = new DomElement('.message', '100px', '100px', 'yellow', '18px')
const message1Element = message1.createElement()
document.querySelector('body').append(message1Element)
message1Element.style.position = 'absolute'
message1Element.style.left = '0px'
message1Element.style.top = '0px'




document.addEventListener('keydown', (e) =>{
    if (e.key == 'ArrowLeft') {
        message1Element.style.left = parseFloat(message1Element.style.left) - 10 +'px'
    }
    if (e.key == 'ArrowRight') {
        message1Element.style.left = parseFloat(message1Element.style.left) + 10 + 'px'
    }
    if (e.key == 'ArrowUp') {
        message1Element.style.top = parseFloat(message1Element.style.top) - 10 + 'px'
    }
    if (e.key == 'ArrowDown') {
        message1Element.style.top = parseFloat(message1Element.style.top) + 10 + 'px'
    }

    
    

})

