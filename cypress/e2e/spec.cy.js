describe("RiffLink E2E Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("1. тест головної сторінки", () => {
    cy.contains("Живий звук та професійні гітарні рифи для твоїх треків").should("be.visible");
    cy.contains("▼ Читати далі").click();
    cy.contains("готові WAV і DI-доріжки за лічені дні").should("be.visible");
    cy.contains("▲ Згорнути").click();
  });

  it("2.тест навігації і пошук", () => {
    cy.contains("Каталог гітаристів").click();
    cy.url().should("include", "/catalog");

    cy.contains("Каталог сесійних гітаристів").should("be.visible");
    cy.contains("Олексій").should("be.visible");

    cy.get('input[placeholder*="Пошук"]').type("Drop D");
    cy.contains("Олексій").should("be.visible");
    cy.contains("Макс").should("not.exist");

    cy.contains("button", "✕").click();
    cy.contains("Макс").should("be.visible");
  });

  it("3. тест фільтрація і додавання гітаріста в обрані'", () => {
    cy.visit("/catalog");
    cy.contains("Олексій").should("be.visible");
    cy.contains("button", "🤍").first().click();

    cy.contains("❤️ Тільки обрані (1)").click();
    cy.contains("Олексій").should("be.visible");
    cy.contains("Макс").should("not.exist");
  });

  it("4. кнопка на плашці гітаріста тест", () => {
    cy.visit("/catalog");
    cy.contains("button", "Замовити").first().click();

    cy.contains("🚀 Швидке замовлення").should("be.visible");
    cy.contains("Залиш свій Telegram і ми зв'яжемося за 15 хвилин.").should("be.visible");

    cy.contains("button", "Закрити ✕").click();
    cy.contains("🚀 Швидке замовлення").should("not.exist");
  });

it("5. тест логіну", () => {
    cy.contains("Логін").click();
    cy.url().should("include", "/login");
    cy.get("footer").should("not.exist");

    cy.get('input[type="email"]').type("test@rifflink.com");
    cy.get('input[type="password"]').type("12345");
    cy.contains("button", "Увійти").click();

    cy.location("pathname").should("eq", "/");
    cy.contains("test@rifflink.com").should("be.visible");

    cy.contains("button", "Вийти").click();
    cy.contains("Логін").should("be.visible");
  });
it("6. тест вілправлення рдеру", () => {
    cy.contains("Оформити замовлення").first().click();
    cy.url().should("include", "/order");

    cy.get('input[placeholder*="Heavy Thrash Riff"]')
      .type("Cyberpunk Metal Track")
      .should("have.value", "Cyberpunk Metal Track");

    cy.get('select[name="genres"]')
      .select("Thrash Metal")
      .should("have.value", "Thrash Metal");

    cy.get('input[type="number"]')
      .type("140")
      .should("have.value", "140");

    cy.get("textarea")
      .type("Потрібен агресивний риф у Drop C з DI-доріжкою")
      .should("have.value", "Потрібен агресивний риф у Drop C з DI-доріжкою");

    cy.contains("button", "ГОТОВО!").should("be.visible").and("not.be.disabled");
  });

it("7. тест вводу короткого паролю", () => {
    cy.visit("/login");
    cy.get('input[type="email"]').type("wtf@gmail.com").should("have.value", "wtf@gmail.com");
    cy.get('input[type="password"]').type("12").should("have.value", "12");
    cy.contains("button", "Увійти").click();

    cy.url().should("include", "/login");
    cy.contains("Невірно вказано логін або пароль").should("be.visible");

  });
it('8. тестимо окремого гітаріста',() => {
    cy.visit('/catalog/1')
    cy.contains('Олексій').should('be.visible')
    cy.contains('← Показати всіх гітаристів').click()
    cy.location("pathname").should("eq", "/catalog");
    cy.contains('Макс').should('be.visible')
  })
it("9. тесчу окремо сьорчинг",() => {
  cy.get('input[placeholder*="Пошук"]').type('шцшуррцушруц').should('have.value', 'шцшуррцушруц')
  cy.contains('Нікого не знайдено за запитом "шцшуррцушруц"')
  cy.contains('RiffLink').click()
  cy.location('pathname').should('eq','/')
  })
it('10. тестинг обраних при 0',() =>{
  cy.visit('/catalog')
  cy.contains('❤️ Тільки обрані (0)').click()
  cy.contains('У тебе поки немає обраних гітаристів. Натисни ❤️ на картці, щоб додати!').should('be.visible')
  cy.contains('button','Показати всіх гітаристів').click()
  cy.contains('Олексій').should('be.visible')
})
});
