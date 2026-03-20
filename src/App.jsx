import { useState } from 'react'

const CURRENT_YEAR = new Date().getFullYear()

const PIZZA_TOPPINGS = [
  'Mozzarella', 'Pepperoni', 'Mushrooms', 'Bell Peppers', 'Black Olives',
  'Onions', 'Italian Sausage', 'Fresh Basil', 'Spinach', 'Anchovies',
  'Bacon', 'Jalapeños', 'Pineapple', 'Artichokes', 'Ricotta',
]

const SALAD_INGREDIENTS = [
  'Romaine Lettuce', 'Arugula', 'Cherry Tomatoes', 'Cucumber', 'Red Onion',
  'Croutons', 'Feta Cheese', 'Avocado', 'Chickpeas', 'Walnuts',
]

const DRESSINGS = ['Ranch', 'Balsamic Vinaigrette', 'Caesar']

const emptyErrors = {
  name: '', yob: '', zipcode: '', password: '',
  food: '', pizza: '', salad: '', dressing: '',
}

export default function App() {
  // ── Form state ──────────────────────────────────────────
  const [name, setName]           = useState('')
  const [yob, setYob]             = useState('')
  const [usResident, setUsResident] = useState(false)
  const [zipcode, setZipcode]     = useState('')
  const [password, setPassword]   = useState('')
  const [food, setFood]           = useState('')          // 'pizza'|'salad'|'neither'|''
  const [toppings, setToppings]   = useState([])          // string[]
  const [ingredients, setIngredients] = useState([])      // string[]
  const [dressing, setDressing]   = useState('')

  const [errors, setErrors]       = useState(emptyErrors)
  const [submitted, setSubmitted] = useState(false)

  // ── Checkbox toggle helpers ──────────────────────────────
  function toggleItem(list, setList, value, max) {
    setList(prev =>
      prev.includes(value)
        ? prev.filter(v => v !== value)
        : prev.length < max ? [...prev, value] : prev
    )
  }

  // ── US checkbox handler ──────────────────────────────────
  function handleUsResident(e) {
    setUsResident(e.target.checked)
    setZipcode('')
  }

  // ── Food radio handler ───────────────────────────────────
  function handleFood(val) {
    setFood(val)
    setToppings([])
    setIngredients([])
    setDressing('')
  }

  // ── Validation ───────────────────────────────────────────
  function validate() {
    const errs = { ...emptyErrors }
    let valid = true

    if (!name.trim()) {
      errs.name = 'Name is required.'; valid = false
    } else if (name.trim().length < 3) {
      errs.name = 'Name must be at least 3 characters.'; valid = false
    }

    if (!yob) {
      errs.yob = 'Year of birth is required.'; valid = false
    } else {
      const n = parseInt(yob, 10)
      if (isNaN(n) || n <= 1900 || n >= CURRENT_YEAR) {
        errs.yob = `Year must be between 1901 and ${CURRENT_YEAR - 1}.`; valid = false
      }
    }

    if (usResident) {
      if (!zipcode) {
        errs.zipcode = 'ZIP code is required for US residents.'; valid = false
      } else if (!/^\d{5}$/.test(zipcode)) {
        errs.zipcode = 'ZIP code must be exactly 5 digits.'; valid = false
      }
    }

    if (!password) {
      errs.password = 'Password is required.'; valid = false
    } else if (password.length < 8) {
      errs.password = 'Password must be at least 8 characters.'; valid = false
    }

    if (!food) {
      errs.food = 'Please select a preferred food item.'; valid = false
    }

    if (food === 'pizza') {
      if (toppings.length === 0) {
        errs.pizza = 'Please select at least 1 topping.'; valid = false
      } else if (toppings.length > 5) {
        errs.pizza = 'You may select at most 5 toppings.'; valid = false
      }
    }

    if (food === 'salad') {
      if (ingredients.length < 3 || ingredients.length > 6) {
        errs.salad = `Select between 3 and 6 ingredients (you picked ${ingredients.length}).`
        valid = false
      }
      if (!dressing) {
        errs.dressing = 'Please select exactly 1 dressing.'; valid = false
      }
    }

    setErrors(errs)
    return valid
  }

  // ── Submit ───────────────────────────────────────────────
  function handleSubmit(e) {
    e.preventDefault()
    if (validate()) setSubmitted(true)
  }

  // ── Render ───────────────────────────────────────────────
  if (submitted) {
    return (
      <main>
        <header>
          <h1>Food Delivery Registration</h1>
        </header>
        <section className="success-banner">
          <h2>Accepted!</h2>
          <p>Thanks for registering, {name.trim()}! Your food is on its way.</p>
        </section>
      </main>
    )
  }

  return (
    <main>
      <header>
        <h1>Food Delivery Registration</h1>
        <p>Sign up and we'll send you a pizza or salad!</p>
      </header>

      <form onSubmit={handleSubmit} noValidate>

        {/* ── Personal Info ── */}
        <fieldset>
          <legend>Personal Info</legend>

          <label className="field" htmlFor="name">
            Name <abbr title="required">*</abbr>
            <input
              type="text" id="name" value={name}
              onChange={e => setName(e.target.value)}
              className={errors.name ? 'invalid' : ''}
              placeholder="Jane Doe" autoComplete="name"
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </label>

          <label className="field" htmlFor="yob">
            Year of Birth <abbr title="required">*</abbr>
            <input
              type="number" id="yob" value={yob}
              onChange={e => setYob(e.target.value)}
              className={errors.yob ? 'invalid' : ''}
              placeholder="2000" min="1901" max={CURRENT_YEAR - 1}
            />
            {errors.yob && <span className="error">{errors.yob}</span>}
          </label>

          <label className="check-label" htmlFor="us-resident">
            <input
              type="checkbox" id="us-resident"
              checked={usResident} onChange={handleUsResident}
            />
            Do you live in the United States?
          </label>

          {usResident && (
            <label className="field" htmlFor="zipcode">
              ZIP Code <abbr title="required">*</abbr>
              <input
                type="text" id="zipcode" value={zipcode}
                onChange={e => setZipcode(e.target.value)}
                className={errors.zipcode ? 'invalid' : ''}
                placeholder="94010" maxLength={5} inputMode="numeric"
              />
              {errors.zipcode && <span className="error">{errors.zipcode}</span>}
            </label>
          )}

          <label className="field" htmlFor="password">
            Password <abbr title="required">*</abbr>
            <input
              type="password" id="password" value={password}
              onChange={e => setPassword(e.target.value)}
              className={errors.password ? 'invalid' : ''}
              placeholder="Min. 8 characters" autoComplete="new-password"
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </label>
        </fieldset>

        {/* ── Food Choice ── */}
        <fieldset>
          <legend>Preferred Food <abbr title="required">*</abbr></legend>
          {errors.food && <span className="error">{errors.food}</span>}

          {['pizza', 'salad', 'neither'].map(opt => (
            <label className="radio-label" key={opt}>
              <input
                type="radio" name="food" value={opt}
                checked={food === opt}
                onChange={() => handleFood(opt)}
              />
              {opt === 'pizza' ? 'Pizza 🍕' : opt === 'salad' ? 'Salad 🥗' : 'Neither'}
            </label>
          ))}
        </fieldset>

        {/* ── Pizza Customization ── */}
        {food === 'pizza' && (
          <fieldset>
            <legend>Pizza Toppings <small>(choose 1–5)</small> <abbr title="required">*</abbr></legend>
            {errors.pizza && <span className="error">{errors.pizza}</span>}
            <ul className="checkbox-grid">
              {PIZZA_TOPPINGS.map(t => (
                <li key={t}>
                  <label>
                    <input
                      type="checkbox" value={t}
                      checked={toppings.includes(t)}
                      onChange={() => toggleItem(toppings, setToppings, t, 5)}
                    />
                    {t}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        )}

        {/* ── Salad Customization ── */}
        {food === 'salad' && (
          <fieldset>
            <legend>Salad Ingredients <small>(choose 3–6)</small> <abbr title="required">*</abbr></legend>
            {errors.salad && <span className="error">{errors.salad}</span>}
            <ul className="checkbox-grid">
              {SALAD_INGREDIENTS.map(ing => (
                <li key={ing}>
                  <label>
                    <input
                      type="checkbox" value={ing}
                      checked={ingredients.includes(ing)}
                      onChange={() => toggleItem(ingredients, setIngredients, ing, 6)}
                    />
                    {ing}
                  </label>
                </li>
              ))}
            </ul>

            <fieldset className="dressing-fieldset">
              <legend>Dressing <small>(choose exactly 1)</small> <abbr title="required">*</abbr></legend>
              {errors.dressing && <span className="error">{errors.dressing}</span>}
              {DRESSINGS.map(d => (
                <label className="radio-label" key={d}>
                  <input
                    type="radio" name="dressing" value={d}
                    checked={dressing === d}
                    onChange={() => setDressing(d)}
                  />
                  {d}
                </label>
              ))}
            </fieldset>
          </fieldset>
        )}

        <p className="required-note"><abbr title="required">*</abbr> Required fields</p>
        <button type="submit">Register</button>
      </form>
    </main>
  )
}