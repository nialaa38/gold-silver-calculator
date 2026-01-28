import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PurityCalculatorGrid from '../../components/PurityCalculatorGrid.vue'

describe('PurityCalculatorGrid Component', () => {
  it('should render with grid title', () => {
    const wrapper = mount(PurityCalculatorGrid)
    expect(wrapper.find('.grid-title').text()).toBe('Precious Metals Calculator')
  })

  it('should render gold and silver sections', () => {
    const wrapper = mount(PurityCalculatorGrid)
    expect(wrapper.find('.gold-section').text()).toContain('Gold Calculators')
    expect(wrapper.find('.silver-section').text()).toContain('Silver Calculators')
  })

  it('should render multiple calculator instances', () => {
    const wrapper = mount(PurityCalculatorGrid)
    const calculators = wrapper.findAllComponents({ name: 'Calculator' })
    expect(calculators.length).toBe(5) // 3 gold + 2 silver calculators
  })

  it('should emit logout event when global logout button is clicked', async () => {
    const wrapper = mount(PurityCalculatorGrid)
    await wrapper.find('.global-logout-btn').trigger('click')
    expect(wrapper.emitted().logout).toBeTruthy()
  })

  it('should have a single global logout button', () => {
    const wrapper = mount(PurityCalculatorGrid)
    const logoutButtons = wrapper.findAll('.global-logout-btn')
    expect(logoutButtons.length).toBe(1)
  })

  it('should not pass logout events from individual calculators', () => {
    const wrapper = mount(PurityCalculatorGrid)
    const calculators = wrapper.findAllComponents({ name: 'Calculator' })
    
    // Verify that calculators don't have showLogout prop set to true
    calculators.forEach(calculator => {
      expect(calculator.props('showLogout')).toBe(false)
    })
  })
})