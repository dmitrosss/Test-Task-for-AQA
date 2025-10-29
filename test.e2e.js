import assert from "assert/strict"

describe("Webdriverio main page", () => {
    xit("should have correct title", async () => {
        await browser.url(`https://webdriver.io/`);

        const title = await browser.getTitle()
        console.log(title);

        await expect(browser).toHaveTitle("WebdriverIO · Next-gen browser and mobile automation test framework for Node.js | WebdriverIO")
    });
    
    xit("should show addValue command", async () => {
        await browser.url(`https://the-internet.herokuapp.com/login`);

        let input = await $("#username")
        await input.addValue("hello")
        await browser.pause(2000)

        await input.addValue(123)
        await browser.pause(2000)

        await expect(input).toHaveValue("hello123")
    });

    xit("should show setValue command", async () => {
        await browser.url(`https://the-internet.herokuapp.com/login`);

        let input = await $("#username")
        await input.setValue("world")
        await input.setValue("hello")
        await browser.pause(2000)
        
        console.log(await input.getValue())
        await expect(input).toHaveValue("hello")
    });

    xit("should show click command", async () => {
        await browser.url(`https://the-internet.herokuapp.com/login`);

        let loginButton = await $(".radius")
        await browser.pause(2000)
        await loginButton.click()
        await browser.pause(4000)

        let inputUsername = await $("#username")
        await inputUsername.addValue("tomsmith")
        await browser.pause(2000)

        let inputPassword = await $("#password")
        await inputPassword.addValue("SuperSecretPassword!")
        await browser.pause(4000)

        await loginButton.click()
        await browser.pause(4000)
    });

    xit("should show getAttribute command", async () => {
        await browser.url(`https://dou.ua/search`);

        let inputSearch = await $('#gsc-i-id1')
        let attr = await inputSearch.getAttribute("aria-label")
        console.log("Placeholder attribute is: " + attr)

        await inputSearch.setValue("Cat")
        attr = await inputSearch.getValue()
        await browser.pause(2000)
        console.log("Value attribute is: " + attr)
    });

    xit("should show gerLocation command", async () => {
        await browser.url(`https://dou.ua`);

        let inputSearch = await $('#txtGlobalSearch')
        let location = await inputSearch.getLocation()
        console.log("Locatiov is: " + location)

        let xLocation = await inputSearch.getLocation("x")
        console.log("Location by x is: " + xLocation)
    });

    xit("should show getText command", async () => {
        await browser.url(`https://webdriver.io`);

        let subtitle = await $('.hero__subtitle')
        console.log("Subtitle text is: " + await subtitle.getText())
    });

    xit("should open API page and check URL, title and Attribute", async () => {
        await browser.url(`https://webdriver.io`);

        const apiButton = await $(".nav a[href='/docs/api']")
        await browser.pause(4000)
        await apiButton.click()
        await browser.pause(4000)

        await expect(browser).toHaveUrl("https://webdriver.io/docs/api")

        const heading = await $("h1");
        await expect(heading).toHaveText('Introduction')

        let webDriverLink = await $("a[href='/docs/api/webdriver']")
        let href = await webDriverLink.getAttribute("href")
        await expect(href).toBe("/docs/api/webdriver")
    })

    xit("should open search, input text and cansel it", async () => {
        await browser.url(`https://webdriver.io/docs/api`)

        let searchButton = await $(".DocSearch-Button-Container")
        await browser.pause(2000)
        await searchButton.click()
        await browser.pause(2000)
        
        let inputSearch = await $(".DocSearch-Input")
        await inputSearch.setValue("all is done")
        await browser.pause(2000)

        let cancelButton = await $(".DocSearch-Reset")
        await cancelButton.click()

    })

    xit("should show if an element is clickable", async () => {
        await browser.url(`https://webdriver.io`);

        const blogButton = await $('.button[href="/docs/gettingstarted"]')
        let clickable = await blogButton.isClickable()
        console.log("Is clickable: " + clickable)
    })

    xit("should show if an element is displayed", async () => {
        await browser.url(`https://webdriver.io`);
        
        const blogButton = await $('.button[href="/docs/gettingstarted"]')
        let displayed = await blogButton.isDisplayed()
        console.log("Is displayed: " + displayed)
    })

    xit("should show if an element is visible", async () => {
        await browser.url(`https://webdriver.io`);

        const blogButton = await $('.button[href="/docs/gettingstarted"]')
        const isInViewport = await browser.execute((el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }, blogButton);
    console.log("Is blog button in viewport: " + isInViewport)
    }) // трохи підправив за допомогою ChatGPT, оскільик од вказани й в відео не працював кореткно і видавав помилку, що blogButton.isDisplayedInViewport is not a function

    xit("should show if an element is enabled", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedButton = await $('.button[href="/docs/gettingstarted"]')
        let isEnabled = await getStartedButton.isEnabled()
        console.log("Is get started button enabled: " + isEnabled)
    })

    xit("should show if an element is focused", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedButton = await $('.button[href="/docs/gettingstarted"]')
        let isFocused = await getStartedButton.isFocused()
        console.log("Is get started button focused before click: " + isFocused)
        await browser.pause(2000)
        await getStartedButton.click()
        console.log("Is get started button focused after click: " + isFocused)
        await browser.pause(2000)
    })

    xit("should show movement to element action", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedLink = await $('.footer__link-item[href="/docs/gettingstarted"]')
        await browser.pause(2000)
        await getStartedLink.scrollIntoView()
        await browser.pause(2000)

    })

    xit("should show save screenshot command", async () => {
        await browser.url(`https://webdriver.io`);

        const getStartedLink = await $('.footer__link-item[href="/docs/gettingstarted"]')
        await browser.pause(2000)
        await getStartedLink.scrollIntoView()
        await browser.pause(2000)
        await getStartedLink.saveScreenshot('linkScreenshot.png')
    })

    xit("should switch to another window", async () => {
        await browser.url(`https://webdriver.io`);

        await browser.newWindow(`https://google.com`)
        await browser.pause(2000)
        
        await browser.switchWindow(`https://webdriver.io`)
        await browser.pause(2000)
    })

    xit("should show waitUntil command", async () => {
        await browser.url(`https://webdriver.io`)

        await browser.waitUntil(async () => {
            return $('.button[href="/docs/gettingstarted"]').isDisplayed();
        }, 5000, "Button is not displayed")
    })

    xit("should get html for certain elements", async () => {
        await browser.url(`https://webdriver.io`)

        const outerHTML = await $('.dropdown__menu').getHTML()
        console.log("outerHTML: " + outerHTML)

        const innerHTML = await $('.dropdown__menu').getHTML(false)
        console.log("innerHTML: " + innerHTML)
    })

    xit("homework lesson #13", async () => {
        await browser.url(`https://webdriver.io`);

        const apiButton = await $("nav a[href='/docs/api']")
        await browser.pause(4000)
        await apiButton.click()
        await browser.pause(4000)

        const getBlogLink = await $("footer a[href='/blog']")
        await browser.pause(2000)
        await getBlogLink.scrollIntoView()
        await browser.pause(2000)

        const getNextButton = await $('main a[href="/docs/api/protocols"]')
        let isEnabled = await getNextButton.isEnabled()
        console.log("Is get started button enabled: " + isEnabled)
        let displayed = await getNextButton.isDisplayed()
        console.log("Is displayed: " + displayed)
        
        const outerHTML = await $('main a[href="/docs/api/protocols').getHTML()
        console.log("outerHTML: " + outerHTML)

        const innerHTML = await $('main a[href="/docs/api/protocols').getHTML(false)
        console.log("innerHTML: " + innerHTML)

        const goNextButton = await $('main a[href="/docs/api/protocols"]')
        await browser.pause(4000)
        await goNextButton.click()
        await browser.pause(4000)

        await browser.waitUntil(async () => {
            return $('h2[id="webdriver-protocol"]').isDisplayed();
        }, 5000, "Button is not displayed")
    })

})

describe("GitHub main tests", () => {

    xit("should open the main page and check the title (expect)", async () => {
        await browser.url("https://github.com");
        const title = await browser.getTitle();
        expect(title).toContain("GitHub");
    });

    xit("should display the search input when clicking search icon (assert)", async () => {
        await browser.url("https://github.com");

        const searchButton = await $('button[data-action="click:qbsearch-input#handleExpand"]');
        await browser.pause(2000)
        await searchButton.click();

        const searchInput = await $('#query-builder-test');
        await browser.pause(2000)
        const visible = await searchInput.isDisplayed();

        assert.ok(visible, "Search input should be visible after clicking search icon");
    });

    xit("should check that the ‘Sign in’ button is visible and clickable (expect)", async () => {
        await browser.url("https://github.com");

        const signInButton = await $('a.HeaderMenu-link--sign-up');
        const visible = await signInButton.isDisplayed();
        const clickable = await signInButton.isClickable();

        expect(visible).toBe(true);
        expect(clickable).toBe(true);
    });

    xit("should open the Sign in page and verify URL (assert)", async () => {
        await browser.url("https://github.com");
        const signInButton = await $('a.HeaderMenu-link--sign-up');
        await signInButton.click();

        const currentUrl = await browser.getUrl();
        assert.ok(currentUrl.includes("/signup"), "URL should contain '/signup'");
    });

    xit("should search for a repository (assert)", async () => {
        await browser.url("https://github.com");

        const searchButton = await $('button[data-action="click:qbsearch-input#handleExpand"]');
        await browser.pause(2000)
        await searchButton.click();

        const searchInput = await $('#query-builder-test');
        await browser.pause(2000)
        await searchInput.setValue("webdriverio");
        await browser.pause(2000)
        await browser.keys("Enter");
        
        await browser.waitUntil(async () => {
            return $('h3').isDisplayed();
        }, 10000, "Search results header is not displayed")        

        const resultsHeader = await $('h3');
        const visible = await resultsHeader.isDisplayed();
        assert.ok(visible, "Search results header should be visible");
    });

});

describe("Final homework", () => {

    it("TC1", async () => {
        await browser.url("https://github.com");

        const signUp = await $('a.HeaderMenu-link--sign-up');
        await browser.pause(2000);
        await signUp.click();
        await browser.waitUntil(async () => {
            return $('#signup-form-fields').isDisplayed();
        }, 10000, "Search results header is not displayed")

        const emailInput = await $('input[type="email"]');
        await emailInput.setValue("sureppost@gmail.com");
        await browser.pause(2000);

        const passwordInput = await $('input[type="password"]');
        await passwordInput.setValue("superhardpasword@1234");
        await browser.pause(2000);

        const userNameInput = await $('#login');
        await userNameInput.setValue("superusername:)");
        await browser.pause(2000);



        const creatAccountButton = await $('button[data-target="signup-form.SignupButton"]');
        await creatAccountButton.scrollIntoView()
        await browser.pause(1000)
        await creatAccountButton.click()
        await browser.pause(2000)
    });

    it("TC2", async () => {
        await browser.url("https://github.com");

        const searchText = await $('//h2[contains(text(), "Millions of developers and businesses")]')
        await searchText.scrollIntoView()
        await browser.pause(2000)
        
        const tryFreeButton = await $('a[href="/github-copilot/pro"]')
        const isInViewport = await browser.execute((el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
        }, tryFreeButton);
        console.log("Is blog button in viewport: " + isInViewport)
        await  tryFreeButton.click()
        await browser.waitUntil(async () => {
            return $('//h1[contains(text(), "Try Copilot Pro for 30 days free")]').isDisplayed();
        }, 10000, "Search results header is not displayed")

        const tryNowButton = await $('button.Button--primary.Button--large')
        await tryNowButton.click()
        await browser.pause(2000)
        });


    it("TC3", async () => {
        await browser.url("https://github.com");

        const subscribeButton = await $('a[href="https://resources.github.com/newsletter/"]')
        await subscribeButton.scrollIntoView()
        let subscribeButtonClickable = await subscribeButton.isClickable()
        console.log("Is clickable: " + subscribeButtonClickable)
        await subscribeButton.click()
        
        await browser.pause(4000)
                
        const newUrl = await browser.getUrl();
        assert.ok(newUrl.includes("https://resources.github.com/newsletter/"), "URL should contain '/newsletter'");

        const inputWorkEmail = await $('input[type="email"]');
        await inputWorkEmail.scrollIntoView()
        await browser.pause(2000)
        await inputWorkEmail.addValue('workEmail@favoriteWork.com')
        await browser.pause(2000)

        const selectCountry = await $('#country')
        await selectCountry.scrollIntoView()
        await selectCountry.click()
        await browser.pause(2000)
        await selectCountry.selectByVisibleText('Ukraine');

        const checkBoxButton = await $('#gated-agree-marketingEmailOptin1')
        await checkBoxButton.click()
        await browser.pause(2000)

        const subscribeButton1 = await $('button[type="submit"][class*="Button--primary"]')
        await subscribeButton1.click()

        await browser.waitUntil(async () => {
            return $('//h1[contains(text(), "Thanks for subscribing!")]').isDisplayed();
        }, 10000, "Search results header is not displayed")

    });

    it("TC4", async () => {
        await browser.url("https://github.com");

        const searchButton = await $('button[data-action="click:qbsearch-input#handleExpand"]');
        await browser.pause(2000)
        await searchButton.click();

        const searchInput = await $('#query-builder-test');
        await browser.pause(2000)
        await searchInput.setValue("webdriverio");
        await browser.pause(2000)
        await browser.keys("Enter");
        
        await browser.waitUntil(async () => {
            return $('h3').isDisplayed();
        }, 10000, "Search results header is not displayed")        

        const resultsHeader = await $('h3');
        const visible = await resultsHeader.isDisplayed();
        assert.ok(visible, "Search results header should be visible");
        
    });

    it("TC5", async () => {
        await browser.url("https://github.com");

        const pricingLink = await $('a[href="https://github.com/pricing"]');
        await pricingLink.click()
        await browser.pause(2000)

        const pricingHomeText = await $('h1.h2-mktg')
        let displayed1 = await pricingHomeText.waitForDisplayed(5000)
        console.log("Is displayed: " + displayed1)
        await browser.pause(2000)

        const compareAllFeatures = await $('a[href="#compare-features"]')
        await compareAllFeatures.scrollIntoView()
        await browser.pause(2000)
        await compareAllFeatures.click()
        await browser.pause(2000)

        const compareFeaturesText = await $('//h1[contains(text(), "Compare features")]')
        let displayed2 = await compareFeaturesText.waitForDisplayed(5000)
        console.log("Is displayed: " + displayed2)
        await browser.pause(2000)

    });

})