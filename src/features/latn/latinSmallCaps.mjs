/**
 * Apply the Latin small caps (smcp) feature to a range of tokens.
 *
 * Lowercase glyphs covered by the feature are substituted with their
 * small-caps counterpart. Capitals and glyphs outside the coverage table
 * are left untouched.
 */

import { ContextParams } from '../../tokenizer.mjs';
import applySubstitution from '../applySubstitution.mjs';

/**
 * Update context params
 * @param {any} tokens a list of tokens
 * @param {number} index current item index
 */
function getContextParams(tokens, index) {
    const context = tokens.map(token => token.activeState.value);
    return new ContextParams(context, index || 0);
}

/**
 * Apply the small caps substitution to a context range
 * @param {ContextRange} range a range of tokens
 */
function latinSmallCaps(range) {
    const script = 'latn';
    const tag = 'smcp';
    if (!this.query.getFeature({ tag, script })) return;
    let tokens = this.tokenizer.getRangeTokens(range);
    let contextParams = getContextParams(tokens);
    for (let index = 0; index < contextParams.context.length; index++) {
        contextParams.setCurrentIndex(index);
        let substitutions = this.query.lookupFeature({
            tag, script, contextParams
        });
        if (substitutions.length) {
            for (let i = 0; i < substitutions.length; i++) {
                const action = substitutions[i];
                applySubstitution(action, tokens, index);
            }
            contextParams = getContextParams(tokens);
        }
    }
}

export default latinSmallCaps;
