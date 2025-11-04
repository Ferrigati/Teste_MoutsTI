/// <reference types="cypress" />
import Ajv from 'ajv';

const ajv = new Ajv({ allErrors: true, strict: false });

const schemas = {
  produtosList: {
    type: 'object',
    required: ['quantidade', 'produtos'],
    properties: {
      quantidade: { type: 'integer' },
      produtos: {
        type: 'array',
        items: {
          type: 'object',
          required: ['nome', 'preco', 'descricao', 'quantidade', '_id'],
          properties: {
            nome: { type: 'string' },
            preco: { type: 'number' },
            descricao: { type: 'string' },
            quantidade: { type: 'integer' },
            _id: { type: 'string' }
          }
        }
      }
    }
  },
  carrinhosList: {
    type: 'object',
    required: ['quantidade', 'carrinhos'],
    properties: {
      quantidade: { type: 'integer' },
      carrinhos: { type: 'array' }
    }
  }
};

function validateSchema(schema, data) {
  const validate = ajv.compile(schema);
  const valid = validate(data);
  if (!valid) {
    throw new Error('Schema validation failed: ' + JSON.stringify(validate.errors, null, 2));
  }
}

context('API Serverest', () => {
  it('1) POST /login — sucesso com credenciais válidas', () => {
    cy.api('POST', '/login', {
      failOnStatusCode: false,
      body: {
        email: 'fulano@qa.com',
        password: 'teste'
      }
    }).then((res) => {
      expect(res.status, 'status 200').to.eq(200);
      expect(res.body).to.have.property('message');
      expect(res.body).to.have.property('authorization');
      expect(res.body.message).to.match(/sucesso/i);
      expect(res.body.authorization).to.match(/^Bearer\s.+/);
    });
  });

  it('2) POST /login — 401 com credenciais inválidas', () => {
    cy.api('POST', '/login', {
      failOnStatusCode: false,
      body: {
        email: 'invalido@qa.com',
        password: 'errado'
      }
    }).then((res) => {
      expect(res.status).to.eq(401);
      expect(res.body).to.have.property('message');
      expect(res.body.message).to.match(/inválid|invalido/i);
    });
  });

  it('3) GET /produtos e GET /carrinhos — listar e validar schema', () => {
    cy.api('GET', '/produtos').then((res) => {
      expect(res.status).to.eq(200);
      validateSchema(schemas.produtosList, res.body);
      if (res.body.produtos.length) {
        const p = res.body.produtos[0];
        expect(p).to.have.keys(['nome', 'preco', 'descricao', 'quantidade', '_id']);
      }
    });
    cy.api('GET', '/carrinhos').then((res) => {
      expect(res.status).to.eq(200);
      validateSchema(schemas.carrinhosList, res.body);
      if (res.body.carrinhos.length) {
        const c = res.body.carrinhos[0];
        expect(c).to.have.keys(['produtos', 'precoTotal', 'quantidadeTotal', 'idUsuario', '_id']);
      }
    });
  });
});
