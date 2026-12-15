
import { useState } from 'react';

export default function Form() {
    const [formData, setFormData] = useState({
        fullname: 'Rahul Kumar',
        email: 'geeks@12345gmail.com',
        enteryourpassword: '',
        confirmyourpassword: '',
        gender: 'male',
        dob: '2009-06-10',
        address: 'Noida Sector 137'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.enteryourpassword !== formData.confirmyourpassword) {
            alert('Passwords do not match!');
            return;
        }

        console.log(formData);
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <legend>User personal information</legend>

                    <label htmlFor="fullname">
                        Enter your full name
                    </label>
                    <input
                        type="text"
                        id="fullname"
                        name="fullname"
                        value={formData.fullname}
                        onChange={handleChange}
                    />

                    <label htmlFor="email">
                        Enter your email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <label htmlFor="enteryourpassword">
                        Enter your password
                    </label>
                    <input
                        type="password"
                        id="enteryourpassword"
                        name="enteryourpassword"
                        value={formData.enteryourpassword}
                        onChange={handleChange}
                    />

                    <label htmlFor="confirmyourpassword">
                        Confirm your password
                    </label>
                    <input
                        type="password"
                        id="confirmyourpassword"
                        name="confirmyourpassword"
                        value={formData.confirmyourpassword}
                        onChange={handleChange}
                    />

                    <label>Enter your gender</label>

                    <div className="radio-group">
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="male"
                                checked={formData.gender === 'male'}
                                onChange={handleChange}
                            />
                            Male
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="female"
                                checked={formData.gender === 'female'}
                                onChange={handleChange}
                            />
                            Female
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="others"
                                checked={formData.gender === 'others'}
                                onChange={handleChange}
                            />
                            Others
                        </label>
                    </div>

                    <label htmlFor="dob">
                        Enter your Date of Birth
                    </label>
                    <input
                        type="date"
                        id="dob"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                    />

                    <label htmlFor="address">
                        Enter your Address:
                    </label>
                    <textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                    />

                    <button type="submit" className="submit-btn">
                        submit
                    </button>

                </fieldset>
            </form>
        </div>
    );
}
