import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By

@pytest.fixture
def browser():
    driver = webdriver.Chrome()
    yield driver
    driver.quit()

@pytest.mark.parametrize('url', ['http://localhost:8000'])
def test_ball_bounces(browser, url):
    browser.get(url)
    ball = browser.find_element(By.ID, 'ball')
    assert ball.is_displayed()
    # Add more assertions to check the ball's movement and boundary detection
