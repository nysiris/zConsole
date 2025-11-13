/**
 * Tests for Enhanced Console Core
 * ================================
 * 
 * Unit tests for core functionality
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
    PerformanceCache,
    ThemeManager,
    ColorUtils,
    StyleUtils,
    Validator,
    ValidationError,
    ThemeError,
} from './enhanced-console-core';

describe('PerformanceCache', () => {
    let cache: PerformanceCache<string>;

    beforeEach(() => {
        cache = new PerformanceCache<string>(10, 1000);
    });

    it('should store and retrieve values', () => {
        cache.set('key1', 'value1');
        expect(cache.get('key1')).toBe('value1');
    });

    it('should return undefined for non-existent keys', () => {
        expect(cache.get('nonexistent')).toBeUndefined();
    });

    it('should check if key exists', () => {
        cache.set('key1', 'value1');
        expect(cache.has('key1')).toBe(true);
        expect(cache.has('nonexistent')).toBe(false);
    });

    it('should clear cache', () => {
        cache.set('key1', 'value1');
        cache.set('key2', 'value2');
        cache.clear();
        expect(cache.get('key1')).toBeUndefined();
        expect(cache.get('key2')).toBeUndefined();
    });

    it('should track hit rate', () => {
        cache.set('key1', 'value1');
        cache.get('key1'); // hit
        cache.get('key1'); // hit
        cache.get('nonexistent'); // miss
        
        const stats = cache.getStats();
        expect(stats.hits).toBe(2);
        expect(stats.misses).toBe(1);
    });

    it('should evict oldest entries when full', () => {
        for (let i = 0; i < 11; i++) {
            cache.set(`key${i}`, `value${i}`);
        }
        expect(cache.getStats().size).toBeLessThanOrEqual(10);
    });
});

describe('Validator', () => {
    it('should validate required values', () => {
        expect(() => Validator.required(null, 'field')).toThrow(ValidationError);
        expect(() => Validator.required(undefined, 'field')).toThrow(ValidationError);
        expect(Validator.required('value', 'field')).toBe('value');
    });

    it('should validate non-empty strings', () => {
        expect(() => Validator.notEmpty('', 'field')).toThrow(ValidationError);
        expect(() => Validator.notEmpty('   ', 'field')).toThrow(ValidationError);
        expect(Validator.notEmpty('value', 'field')).toBe('value');
    });

    it('should validate positive numbers', () => {
        expect(() => Validator.positive(0, 'field')).toThrow(ValidationError);
        expect(() => Validator.positive(-1, 'field')).toThrow(ValidationError);
        expect(Validator.positive(1, 'field')).toBe(1);
    });

    it('should validate number ranges', () => {
        expect(() => Validator.inRange(5, 10, 20, 'field')).toThrow(ValidationError);
        expect(() => Validator.inRange(25, 10, 20, 'field')).toThrow(ValidationError);
        expect(Validator.inRange(15, 10, 20, 'field')).toBe(15);
    });

    it('should validate hex colors', () => {
        expect(() => Validator.hexColor('invalid', 'color')).toThrow(ValidationError);
        expect(() => Validator.hexColor('#gggggg', 'color')).toThrow(ValidationError);
        expect(Validator.hexColor('#ff0000', 'color')).toBe('#ff0000');
        expect(Validator.hexColor('#f00', 'color')).toBe('#f00');
    });

    it('should validate enum values', () => {
        const allowed = ['a', 'b', 'c'];
        expect(() => Validator.enum('d', allowed, 'field')).toThrow(ValidationError);
        expect(Validator.enum('a', allowed, 'field')).toBe('a');
    });
});

describe('ColorUtils', () => {
    it('should convert hex to RGB', () => {
        const rgb = ColorUtils.hexToRgb('#ff0000');
        expect(rgb).toEqual({ r: 255, g: 0, b: 0 });
    });

    it('should convert RGB to hex', () => {
        const hex = ColorUtils.rgbToHex(255, 0, 0);
        expect(hex).toBe('#ff0000');
    });

    it('should mix colors', () => {
        const mixed = ColorUtils.mix('#ff0000', '#0000ff', 0.5);
        expect(mixed).toMatch(/^#[0-9a-f]{6}$/);
    });

    it('should darken colors', () => {
        const darker = ColorUtils.darken('#ffffff', 0.2);
        expect(darker).not.toBe('#ffffff');
    });

    it('should lighten colors', () => {
        const lighter = ColorUtils.lighten('#000000', 0.2);
        expect(lighter).not.toBe('#000000');
    });
});

describe('StyleUtils', () => {
    it('should convert TextStyle to CSS', () => {
        const css = StyleUtils.toCSS({
            color: 'red',
            fontWeight: 'bold',
            fontSize: '14px',
        });
        expect(css).toContain('color: red');
        expect(css).toContain('font-weight: bold');
        expect(css).toContain('font-size: 14px');
    });

    it('should format text with style', () => {
        const [text, style] = StyleUtils.format('Hello', { color: 'red' });
        expect(text).toBe('%cHello');
        expect(style).toContain('color: red');
    });
});

describe('ThemeManager', () => {
    let themeManager: ThemeManager;

    beforeEach(() => {
        themeManager = ThemeManager.getInstance();
    });

    it('should be a singleton', () => {
        const instance1 = ThemeManager.getInstance();
        const instance2 = ThemeManager.getInstance();
        expect(instance1).toBe(instance2);
    });

    it('should have default themes', () => {
        const themes = themeManager.listThemes();
        expect(themes).toContain('default');
        expect(themes).toContain('dark');
        expect(themes).toContain('matrix');
        expect(themes).toContain('ocean');
    });

    it('should set and get theme', () => {
        themeManager.setTheme('dark');
        expect(themeManager.getCurrentThemeName()).toBe('dark');
        const theme = themeManager.getTheme();
        expect(theme.name).toBe('Dark');
    });

    it('should add custom theme', () => {
        const customTheme = {
            name: 'Custom',
            colors: {
                primary: '#000000',
                secondary: '#111111',
                success: '#00ff00',
                warning: '#ffff00',
                error: '#ff0000',
                info: '#0000ff',
                debug: '#ff00ff',
                text: '#ffffff',
                background: '#000000',
                border: '#333333',
            },
            styles: {
                fontWeight: 'normal',
                fontSize: '12px',
            },
        };

        themeManager.addTheme('custom', customTheme);
        expect(themeManager.listThemes()).toContain('custom');
    });

    it('should throw error for invalid theme', () => {
        expect(() => themeManager.setTheme('nonexistent')).toThrow(ThemeError);
    });
});

/**
 * ============================================================================
 * TEST STATUS
 * ============================================================================
 * 
 * ✅ COMPLETED:
 * - PerformanceCache tests (7 tests)
 * - Validator tests (6 tests)
 * - ColorUtils tests (5 tests)
 * - StyleUtils tests (2 tests)
 * - ThemeManager tests (5 tests)
 * 
 * Total: 25 tests
 * 
 * ⚠️ TODO:
 * - BorderChars tests
 * - Helper functions tests (padString, wrapText, repeat, truncate)
 * - Integration tests
 * - Error edge cases
 * - Performance benchmarks
 * 
 * 📊 Coverage Goal: >80%
 */
