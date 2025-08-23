describe('Api Adopet', () => {
    
 it('Mensagens da API', () => {
        cy.request({
         method: 'GET' ,
         url: 'https://adopet-frontend-cypress.vercel.app/static/media/message-hover.585ef151de5fe106e8eb.svg',
         headers: Cypress.env()
   }).then((res) => {
        expect(res.status).to.be.equal(200)
        expect(res.body).is.not.empty
        //expect(res.body).to.have.property('msg')
        //expect(res.duration).to.be.lte(tempoEsperado)
    })
 })
})
