import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Calculator from '../../components/Calculator.vue'

describe('Calculator Component', () => {
  it('should render with default props', () => {
    const wrapper = mount(Calculator)
    expect(wrapper.find('h2').text()).toBe('Gold / Silver Calculator')
  })

  it('should render with custom title', () => {
    const wrapper = mount(Calculator, {
      props: {
        title: 'Custom Calculator'
      }
    })
    expect(wrapper.find('h2').text()).toBe('Custom Calculator')
  })

  it('should render with purity configuration', () => {
    const purityConfig = {
      type: 'gold',
      purity: 0.999,
      displayName: '24K Gold Calculator',
      colorTheme: 'gold-theme'
    }
    
    const wrapper = mount(Calculator, {
      props: {
        purityConfig,
        title: '24K Gold Calculator'
      }
    })
    
    expect(wrapper.find('h2').text()).toBe('24K Gold Calculator')
    expect(wrapper.find('.calculator').classes()).toContain('gold-theme')
  })

  it('should calculate pure metal content correctly', async () => {
    const purityConfig = {
      type: 'gold',
      purity: 0.999,
      displayName: '24K Gold Calculator',
      colorTheme: 'gold-theme'
    }
    
    const wrapper = mount(Calculator, {
      props: {
        purityConfig
      }
    })
    
    // Get all number inputs and set valid values
    const inputs = wrapper.findAll('input[type="number"]')
    await inputs[0].setValue(3000) // Rate per gram input (first input)
    await inputs[1].setValue(10) // Weight input (second input)
    
    // Wait for reactivity to update
    await wrapper.vm.$nextTick()
    
    // Check that pure metal content is calculated correctly (10 * 0.999 = 9.99)
    expect(wrapper.text()).toContain('9.990g (99.9%)')
  })

  it('should emit logout event when showLogout is true', async () => {
    const wrapper = mount(Calculator, {
      props: {
        showLogout: true
      }
    })
    await wrapper.find('.logout-btn').trigger('click')
    expect(wrapper.emitted().logout).toBeTruthy()
  })

  it('should not show logout button when showLogout is false', () => {
    const wrapper = mount(Calculator, {
      props: {
        showLogout: false
      }
    })
    expect(wrapper.find('.logout-btn').exists()).toBe(false)
  })

  it('should not show logout button by default', () => {
    const wrapper = mount(Calculator)
    expect(wrapper.find('.logout-btn').exists()).toBe(false)
  })

  it('should show validation errors for invalid inputs', async () => {
    const purityConfig = {
      type: 'gold',
      purity: 0.999,
      displayName: '24K Gold Calculator',
      colorTheme: 'gold-theme'
    }
    
    const wrapper = mount(Calculator, {
      props: {
        purityConfig
      }
    })
    
    // Set invalid rate (too high for gold)
    const inputs = wrapper.findAll('input[type="number"]')
    await inputs[0].setValue(10000) // Rate per gram input (way too high)
    
    // Wait for reactivity to update
    await wrapper.vm.$nextTick()
    
    // Check that validation error is shown
    expect(wrapper.text()).toContain('Rate should be between')
  })

  it('should show results only when form is valid', async () => {
    const purityConfig = {
      type: 'gold',
      purity: 0.999,
      displayName: '24K Gold Calculator',
      colorTheme: 'gold-theme'
    }
    
    const wrapper = mount(Calculator, {
      props: {
        purityConfig
      }
    })
    
    // Initially should show validation message
    expect(wrapper.text()).toContain('Please enter valid values')
    
    // Set valid values
    const inputs = wrapper.findAll('input[type="number"]')
    await inputs[0].setValue(3000) // Valid rate
    await inputs[1].setValue(10) // Valid weight
    
    // Wait for reactivity to update
    await wrapper.vm.$nextTick()
    
    // Should now show results
    expect(wrapper.text()).toContain('Total:')
    expect(wrapper.text()).toContain('Pure Metal Content:')
  })
})